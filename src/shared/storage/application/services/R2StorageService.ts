//Files: src/shared/storage/application/services/R2StorageService.ts

import { randomUUID } from "node:crypto";
import {
    DeleteObjectCommand,
    GetObjectCommand,
    PutObjectCommand,
    S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl as presignS3Url } from "@aws-sdk/s3-request-presigner";

import { getR2Env } from "@/core/env";
import type { StorageInterface } from "@/shared/storage/interfaces/StorageInterface";

const ALLOWED_MIME_TYPES = new Set<string>(["image/jpeg", "image/png", "image/webp"]);

const MIME_EXTENSION_MAP: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
};

const DEFAULT_MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const DEFAULT_SIGNED_URL_EXPIRES_SECONDS = 300; // 5 menit

export const PRIVATE_STORAGE_PREFIX = "private/kyc";

export interface R2StorageConfig {
    endpoint: string;
    accessKeyId: string;
    secretAccessKey: string;
    bucketName: string;
    publicUrl: string;
    maxFileSizeBytes?: number;
}

function normalizeFolder(folder: string): string {
    const cleaned = folder
        .replace(/\\/g, "/")
        .split("/")
        .filter((segment) => segment.length > 0 && segment !== "." && segment !== "..")
        .join("/");

    if (!cleaned) {
        throw new Error("Invalid upload folder");
    }

    return cleaned;
}

function stripTrailingSlash(url: string): string {
    return url.endsWith("/") ? url.slice(0, -1) : url;
}

export function isPrivateStorageKey(key: string): boolean {
    const normalized = key.startsWith("/") ? key.slice(1) : key;
    return (
        normalized === PRIVATE_STORAGE_PREFIX || normalized.startsWith(`${PRIVATE_STORAGE_PREFIX}/`)
    );
}

export class R2StorageService implements StorageInterface {
    private readonly client: S3Client;
    private readonly bucketName: string;
    private readonly publicUrl: string;
    private readonly maxFileSizeBytes: number;

    constructor(config?: Partial<R2StorageConfig>) {
        const hasFullConfig =
            config?.endpoint &&
            config?.accessKeyId &&
            config?.secretAccessKey &&
            config?.bucketName &&
            config?.publicUrl;

        const resolvedEnv = hasFullConfig ? null : getR2Env();

        const endpoint = config?.endpoint ?? resolvedEnv?.R2_ENDPOINT;
        const accessKeyId = config?.accessKeyId ?? resolvedEnv?.R2_ACCESS_KEY_ID;
        const secretAccessKey = config?.secretAccessKey ?? resolvedEnv?.R2_SECRET_ACCESS_KEY;
        const bucketName = config?.bucketName ?? resolvedEnv?.R2_BUCKET_NAME;
        const publicUrl = config?.publicUrl ?? resolvedEnv?.R2_PUBLIC_URL;

        if (!endpoint || !accessKeyId || !secretAccessKey || !bucketName || !publicUrl) {
            throw new Error("Incomplete Cloudflare R2 storage configuration");
        }

        this.bucketName = bucketName;
        this.publicUrl = stripTrailingSlash(publicUrl);
        this.maxFileSizeBytes = config?.maxFileSizeBytes ?? DEFAULT_MAX_FILE_SIZE_BYTES;

        this.client = new S3Client({
            region: "auto",
            endpoint,
            credentials: {
                accessKeyId,
                secretAccessKey,
            },
        });
    }

    private extractObjectKey(filepath: string): string {
        const trimmed = filepath.trim();
        if (!trimmed) {
            return "";
        }

        if (trimmed.startsWith(`${this.publicUrl}/`)) {
            return trimmed.slice(this.publicUrl.length + 1);
        }

        if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
            const parsedUrl = new URL(trimmed);
            return parsedUrl.pathname.startsWith("/")
                ? parsedUrl.pathname.slice(1)
                : parsedUrl.pathname;
        }

        return trimmed.startsWith("/") ? trimmed.slice(1) : trimmed;
    }

    /* =====================================================
     UPLOAD
    ===================================================== */

    async upload(file: File, folder: string): Promise<string> {
        if (!ALLOWED_MIME_TYPES.has(file.type)) {
            throw new Error(
                `Format file tidak didukung: "${file.type || "tidak diketahui"}". Format yang diizinkan: image/jpeg, image/png, image/webp.`
            );
        }

        if (file.size <= 0) {
            throw new Error("File tidak boleh kosong.");
        }

        if (file.size > this.maxFileSizeBytes) {
            const maxMb = (this.maxFileSizeBytes / (1024 * 1024)).toFixed(1);
            throw new Error(`Ukuran file melebihi batas maksimal ${maxMb} MB.`);
        }

        const extension = MIME_EXTENSION_MAP[file.type];
        if (!extension) {
            throw new Error(`Unable to determine file extension for MIME type: ${file.type}`);
        }

        const safeFolder = normalizeFolder(folder);
        const filename = `${randomUUID()}.${extension}`;
        const key = `${safeFolder}/${filename}`;

        const bytes = await file.arrayBuffer();
        const body = Buffer.from(bytes);

        await this.client.send(
            new PutObjectCommand({
                Bucket: this.bucketName,
                Key: key,
                Body: body,
                ContentType: file.type,
            })
        );

        // Private KYC documents return object key only (never public CDN URL)
        if (isPrivateStorageKey(key)) {
            return key;
        }

        return `${this.publicUrl}/${key}`;
    }

    /* =====================================================
     DELETE
    ===================================================== */

    async delete(filepath: string): Promise<void> {
        const key = this.extractObjectKey(filepath);
        if (!key) {
            return;
        }

        await this.client.send(
            new DeleteObjectCommand({
                Bucket: this.bucketName,
                Key: key,
            })
        );
    }

    /* =====================================================
     PRESIGNED URL (private KYC / time-limited access)
    ===================================================== */

    async getSignedUrl(
        filepath: string,
        expiresInSeconds = DEFAULT_SIGNED_URL_EXPIRES_SECONDS
    ): Promise<string> {
        const key = this.extractObjectKey(filepath);
        if (!key) {
            throw new Error("Invalid object key for presigned URL");
        }

        const command = new GetObjectCommand({
            Bucket: this.bucketName,
            Key: key,
        });

        return presignS3Url(this.client, command, { expiresIn: expiresInSeconds });
    }
}
