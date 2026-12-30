//Files: src/shared/storage/application/services/LocalStorageService.ts

import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

import type { StorageInterface } from "@/shared/storage/interfaces/StorageInterface";

export class LocalStorageService implements StorageInterface {
    /* =====================================================
     UPLOAD
    ===================================================== */

    async upload(file: File, folder: string): Promise<string> {
        const bytes = await file.arrayBuffer();

        const buffer = Buffer.from(bytes);

        const extension = file.name.split(".").pop();

        if (!extension) {
            throw new Error("Invalid file extension");
        }

        const filename = `${randomUUID()}.${extension}`;

        const safeFolder = folder
            .replace(/\\/g, "/")
            .split("/")
            .filter((segment) => segment.length > 0 && segment !== "." && segment !== "..")
            .join("/");

        const uploadDir = path.join(process.cwd(), "public", "uploads", safeFolder);

        await fs.mkdir(uploadDir, {
            recursive: true,
        });

        const filepath = path.join(uploadDir, filename);

        await fs.writeFile(filepath, buffer);

        return `/uploads/${safeFolder}/${filename}`;
    }

    /* =====================================================
     DELETE
    ===================================================== */

    async delete(filepath: string): Promise<void> {
        if (!filepath) {
            return;
        }

        const normalized = filepath.startsWith("/") ? filepath.slice(1) : filepath;

        const fullPath = path.join(process.cwd(), "public", normalized);

        try {
            await fs.unlink(fullPath);
        } catch {
            /**
             * ignore file not found
             */
        }
    }

    /* =====================================================
     SIGNED URL (fallback dev)
    ===================================================== */

    async getSignedUrl(filepath: string): Promise<string> {
        if (!filepath) {
            throw new Error("Filepath is required");
        }
        return filepath.startsWith("/") ? filepath : `/uploads/${filepath}`;
    }
}
