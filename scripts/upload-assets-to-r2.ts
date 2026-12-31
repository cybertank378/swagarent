// Files: scripts/upload-assets-to-r2.ts

import "dotenv/config";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

import { disconnectSeedPrisma, prisma } from "../prisma/seed/lib/prisma";

const MIME_BY_EXT: Readonly<Record<string, string>> = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".avif": "image/avif",
    ".ico": "image/x-icon",
};

function requireEnv(name: string): string {
    const value = process.env[name]?.trim();
    if (!value) {
        throw new Error(`Environment variable wajib "${name}" belum disetel di .env.`);
    }
    return value;
}

function collectFiles(dir: string): string[] {
    const results: string[] = [];
    for (const entry of readdirSync(dir)) {
        const fullPath = path.join(dir, entry);
        const info = statSync(fullPath);
        if (info.isDirectory()) {
            results.push(...collectFiles(fullPath));
        } else {
            const ext = path.extname(entry).toLowerCase();
            if (MIME_BY_EXT[ext]) {
                results.push(fullPath);
            }
        }
    }
    return results;
}

async function objectExists(client: S3Client, bucket: string, key: string): Promise<boolean> {
    try {
        await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
        return true;
    } catch {
        return false;
    }
}

function toR2Url(publicUrl: string, currentPath: string | null): string | null {
    if (!currentPath) return currentPath;
    if (/^https?:\/\//i.test(currentPath)) return currentPath;
    if (!currentPath.startsWith("/assets/")) return currentPath;
    return `${publicUrl}${currentPath}`;
}

async function syncDatabaseUrls(publicUrl: string): Promise<void> {
    console.info("\n[r2-sync] Memperbarui URL gambar di database ke:", publicUrl);

    const [vehicles, galleries, heroes, tourDestinations] = await Promise.all([
        prisma.vehicle.findMany({ select: { id: true, imageBanner: true } }),
        prisma.vehicleGallery.findMany({ select: { id: true, imageUrl: true } }),
        prisma.hero.findMany({ select: { id: true, imageFront: true } }),
        prisma.tourDestination.findMany({ select: { id: true, image: true } }),
    ]);

    let updated = 0;

    for (const v of vehicles) {
        const nextUrl = toR2Url(publicUrl, v.imageBanner);
        if (nextUrl && nextUrl !== v.imageBanner) {
            await prisma.vehicle.update({
                where: { id: v.id },
                data: { imageBanner: nextUrl },
            });
            updated += 1;
        }
    }

    for (const g of galleries) {
        const nextUrl = toR2Url(publicUrl, g.imageUrl);
        if (nextUrl && nextUrl !== g.imageUrl) {
            await prisma.vehicleGallery.update({
                where: { id: g.id },
                data: { imageUrl: nextUrl },
            });
            updated += 1;
        }
    }

    for (const h of heroes) {
        const nextUrl = toR2Url(publicUrl, h.imageFront);
        if (nextUrl && nextUrl !== h.imageFront) {
            await prisma.hero.update({
                where: { id: h.id },
                data: { imageFront: nextUrl },
            });
            updated += 1;
        }
    }

    for (const d of tourDestinations) {
        const nextUrl = toR2Url(publicUrl, d.image);
        if (nextUrl && nextUrl !== d.image) {
            await prisma.tourDestination.update({
                where: { id: d.id },
                data: { image: nextUrl },
            });
            updated += 1;
        }
    }

    console.info(`[r2-sync] Selesai. Total record diperbarui: ${updated}`);
}

async function run(): Promise<void> {
    const argv = process.argv.slice(2);
    const force = argv.includes("--force");
    const syncDb = argv.includes("--sync-db");
    const dryRun = argv.includes("--dry-run");

    const endpoint = requireEnv("R2_ENDPOINT");
    const accessKeyId = requireEnv("R2_ACCESS_KEY_ID");
    const secretAccessKey = requireEnv("R2_SECRET_ACCESS_KEY");
    const bucket = requireEnv("R2_BUCKET_NAME");
    const publicUrl = requireEnv("R2_PUBLIC_URL").replace(/\/$/, "");

    const publicDir = path.resolve(process.cwd(), "public");
    const assetsDir = path.join(publicDir, "assets");
    const files = collectFiles(assetsDir);

    console.info(`[r2-upload] Ditemukan ${files.length} file gambar di public/assets/`);
    console.info(`[r2-upload] Target bucket: ${bucket} | Public URL: ${publicUrl}`);
    if (dryRun) console.info("[r2-upload] Mode --dry-run aktif (tidak mengunggah file).");

    const client = new S3Client({
        region: "auto",
        endpoint,
        credentials: {
            accessKeyId,
            secretAccessKey,
        },
    });

    let uploaded = 0;
    let skipped = 0;

    for (const filePath of files) {
        const rel = path.relative(publicDir, filePath).split(path.sep).join("/");
        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_BY_EXT[ext] ?? "application/octet-stream";

        if (dryRun) {
            console.info(`  [DRY] ${rel} -> ${publicUrl}/${rel}`);
            continue;
        }

        if (!force && (await objectExists(client, bucket, rel))) {
            skipped += 1;
            continue;
        }

        const body = readFileSync(filePath);
        await client.send(
            new PutObjectCommand({
                Bucket: bucket,
                Key: rel,
                Body: body,
                ContentType: contentType,
                CacheControl: "public, max-age=31536000, immutable",
            })
        );
        uploaded += 1;
        console.info(`  [OK] ${rel}`);
    }

    console.info(`[r2-upload] Selesai. Diunggah: ${uploaded}, dilewati (sudah ada): ${skipped}`);

    if (syncDb && !dryRun) {
        await syncDatabaseUrls(publicUrl);
    } else if (!dryRun) {
        console.info(
            "\nTip: Tambahkan flag --sync-db untuk otomatis memperbarui URL gambar di database ke R2_PUBLIC_URL."
        );
    }
}

run()
    .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : String(error);
        console.error(`[r2-upload] Gagal: ${message}`);
        process.exitCode = 1;
    })
    .finally(async () => {
        await disconnectSeedPrisma();
    });
