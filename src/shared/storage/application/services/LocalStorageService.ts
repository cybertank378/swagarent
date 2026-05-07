//Files: src/shared/storage/services/LocalStorageService.ts

import fs from "fs/promises";

import path from "path";

import { randomUUID } from "crypto";

import { StorageInterface } from "@/shared/storage/interfaces/StorageInterface";

export class LocalStorageService implements StorageInterface
{
    /* =====================================================
     UPLOAD
    ===================================================== */

    async upload(
        file: File,
        folder: string,
    ): Promise<string> {
        const bytes =
            await file.arrayBuffer();

        const buffer =
            Buffer.from(bytes);

        const extension =
            file.name
                .split(".")
                .pop();

        if (!extension) {
            throw new Error(
                "Invalid file extension",
            );
        }

        const filename =
            `${randomUUID()}.${extension}`;

        const uploadDir =
            path.join(
                process.cwd(),
                "public",
                "uploads",
                folder,
            );

        await fs.mkdir(
            uploadDir,
            {
                recursive:
                    true,
            },
        );

        const filepath =
            path.join(
                uploadDir,
                filename,
            );

        await fs.writeFile(
            filepath,
            buffer,
        );

        return `/uploads/${folder}/${filename}`;
    }

    /* =====================================================
     DELETE
    ===================================================== */

    async delete(
        filepath: string,
    ): Promise<void> {
        if (!filepath) {
            return;
        }

        const normalized =
            filepath.startsWith(
                "/",
            )
                ? filepath.slice(1)
                : filepath;

        const fullPath =
            path.join(
                process.cwd(),
                "public",
                normalized,
            );

        try {
            await fs.unlink(
                fullPath,
            );
        } catch {
            /**
             * ignore file not found
             */
        }
    }
}