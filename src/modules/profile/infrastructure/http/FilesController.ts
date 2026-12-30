// Files: src/modules/profile/infrastructure/http/FilesController.ts

import fs from "node:fs/promises";
import path from "node:path";
import { type NextRequest, NextResponse } from "next/server";

import { getEnv } from "@/core/env";
import { requireAuth } from "@/modules/auth/infrastructure/http/authGuard";
import type { ProfileRepository } from "@/modules/profile/infrastructure/repo/ProfileRepository";
import { logSecurityEvent } from "@/security/auditLogger";
import { createStorageService } from "@/shared/storage";

const MIME_BY_EXTENSION: Record<string, string> = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
};

const PRESIGNED_URL_TTL_SECONDS = 300; // 5 menit

export class FilesController {
    constructor(private readonly profileRepo: ProfileRepository) {}

    async getDocument(
        request: NextRequest,
        paramsPromise: Promise<{ documentId: string }>
    ): Promise<Response> {
        const auth = await requireAuth(request);
        if (!auth.ok) return auth.response;

        const { documentId } = await paramsPromise;
        const trimmedId = documentId.trim();

        if (!trimmedId) {
            return NextResponse.json(
                { error: "BAD_REQUEST", message: "ID dokumen tidak valid" },
                { status: 400 }
            );
        }

        try {
            const profile = await this.profileRepo.findDocumentByIdOrUserId(trimmedId);

            if (!profile?.photoUrl) {
                return NextResponse.json(
                    { error: "NOT_FOUND", message: "Dokumen tidak ditemukan" },
                    { status: 404 }
                );
            }

            const isAdmin = auth.user.role === "ADMIN";
            const isOwner = profile.userId === auth.user.sub;

            if (!isAdmin && !isOwner) {
                await logSecurityEvent({
                    userId: auth.user.sub,
                    action: "KYC_ACCESS_DENIED",
                    module: "files",
                    entityId: trimmedId,
                    ipAddress: request.headers.get("x-forwarded-for"),
                    userAgent: request.headers.get("user-agent"),
                });
                return NextResponse.json(
                    {
                        error: "FORBIDDEN",
                        message: "Anda tidak memiliki izin mengakses dokumen ini",
                    },
                    { status: 403 }
                );
            }

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "KYC_DOCUMENT_ACCESS",
                module: "files",
                entityId: trimmedId,
                ipAddress: request.headers.get("x-forwarded-for"),
                userAgent: request.headers.get("user-agent"),
            });

            const { STORAGE_DRIVER } = getEnv();

            if (STORAGE_DRIVER === "r2") {
                const storage = createStorageService();
                if (!storage.getSignedUrl) {
                    return NextResponse.json(
                        { error: "SERVER_ERROR", message: "Storage tidak mendukung presigned URL" },
                        { status: 500 }
                    );
                }

                const signedUrl = await storage.getSignedUrl(
                    profile.photoUrl,
                    PRESIGNED_URL_TTL_SECONDS
                );

                if (request.nextUrl.searchParams.get("format") === "json") {
                    return NextResponse.json({
                        url: signedUrl,
                        expiresIn: PRESIGNED_URL_TTL_SECONDS,
                    });
                }

                return NextResponse.redirect(signedUrl, 302);
            }

            const relativePath = profile.photoUrl.startsWith("/")
                ? profile.photoUrl.slice(1)
                : profile.photoUrl;
            const uploadsRoot = path.resolve(process.cwd(), "public");
            const resolvedPath = path.resolve(uploadsRoot, relativePath);

            if (!resolvedPath.startsWith(`${uploadsRoot}${path.sep}`)) {
                return NextResponse.json(
                    { error: "FORBIDDEN", message: "Akses path file tidak diizinkan" },
                    { status: 403 }
                );
            }

            const buffer = await fs.readFile(resolvedPath);
            const ext = path.extname(resolvedPath).toLowerCase();
            const contentType = MIME_BY_EXTENSION[ext] ?? "application/octet-stream";

            return new NextResponse(new Uint8Array(buffer), {
                status: 200,
                headers: {
                    "Content-Type": contentType,
                    "Cache-Control": "private, no-store, max-age=0",
                },
            });
        } catch {
            return NextResponse.json(
                { error: "NOT_FOUND", message: "Dokumen tidak dapat diakses" },
                { status: 404 }
            );
        }
    }
}
