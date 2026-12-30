// Files: prisma/seed/backup-db.ts

import "dotenv/config";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { Prisma, type PrismaClient } from "@/generated/prisma";
import { disconnectSeedPrisma, prisma } from "./lib/prisma";

const MAX_TRANSIENT_RETRIES = 2;

function isTransientConnectionError(error: unknown): boolean {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        return error.code === "P1008" || error.code === "P1001" || error.code === "P1017";
    }
    const message = error instanceof Error ? error.message : String(error);
    return /SocketTimeout|Operation has timed out|ECONNRESET|ETIMEDOUT/i.test(message);
}

function snakeToCamelKey(key: string): string {
    return key.replace(/_([a-z0-9])/g, (_, ch: string) => ch.toUpperCase());
}

function normalizeRawRows(rows: Array<Record<string, unknown>>): Array<Record<string, unknown>> {
    return rows.map((row) => {
        const normalized: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(row)) {
            normalized[snakeToCamelKey(key)] = value;
        }
        return normalized;
    });
}

function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function safeFindMany<T>(
    client: PrismaClient,
    tableName: string,
    query: () => Promise<T[]>
): Promise<T[]> {
    let attempt = 0;

    while (true) {
        try {
            return await query();
        } catch (error: unknown) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === "P2021") {
                    console.warn(
                        `[db:backup] Tabel "${tableName}" belum ada di database, dilewati.`
                    );
                    return [];
                }

                if (error.code === "P2022") {
                    console.warn(
                        `[db:backup] Kolom pada "${tableName}" belum sinkron dengan schema (P2022); menggunakan fallback raw SELECT *.`
                    );
                    const rawRows = await client.$queryRawUnsafe<Array<Record<string, unknown>>>(
                        `SELECT * FROM "${tableName}"`
                    );
                    return normalizeRawRows(rawRows) as unknown as T[];
                }
            }

            if (attempt < MAX_TRANSIENT_RETRIES && isTransientConnectionError(error)) {
                attempt += 1;
                const delayMs = attempt * 1000;
                console.warn(
                    `[db:backup] Koneksi timeout pada "${tableName}", mencoba ulang (${attempt}/${MAX_TRANSIENT_RETRIES}) dalam ${delayMs}ms...`
                );
                await sleep(delayMs);
                continue;
            }

            throw error;
        }
    }
}

async function backupDatabase(): Promise<void> {
    try {
        const roles = await safeFindMany(prisma, "roles", () =>
            prisma.role.findMany({ orderBy: { code: "asc" } })
        );
        const permissions = await safeFindMany(prisma, "permissions", () =>
            prisma.permission.findMany({ orderBy: { code: "asc" } })
        );
        const rolePermissions = await safeFindMany(prisma, "role_permissions", () =>
            prisma.rolePermission.findMany()
        );
        const menus = await safeFindMany(prisma, "menus", () =>
            prisma.menu.findMany({ orderBy: { sortOrder: "asc" } })
        );
        const menuPermissions = await safeFindMany(prisma, "menu_permissions", () =>
            prisma.menuPermission.findMany()
        );
        const users = await safeFindMany(prisma, "users", () =>
            prisma.user.findMany({ orderBy: { createdAt: "asc" } })
        );
        const sessions = await safeFindMany(prisma, "sessions", () =>
            prisma.session.findMany({ orderBy: { createdAt: "asc" } })
        );
        const verificationRequests = await safeFindMany(prisma, "verification_requests", () =>
            prisma.verificationRequest.findMany({ orderBy: { createdAt: "asc" } })
        );
        const customerProfiles = await safeFindMany(prisma, "customer_profiles", () =>
            prisma.customerProfile.findMany({ orderBy: { createdAt: "asc" } })
        );
        const vehicles = await safeFindMany(prisma, "vehicles", () =>
            prisma.vehicle.findMany({ orderBy: { createdAt: "asc" } })
        );
        const vehicleGalleries = await safeFindMany(prisma, "vehicle_galleries", () =>
            prisma.vehicleGallery.findMany({ orderBy: { sortOrder: "asc" } })
        );
        const vehicleTerms = await safeFindMany(prisma, "vehicle_terms", () =>
            prisma.vehicleTerm.findMany({ orderBy: { sortOrder: "asc" } })
        );
        const vehicleExcluded = await safeFindMany(prisma, "vehicle_excluded", () =>
            prisma.vehicleExcluded.findMany({ orderBy: { sortOrder: "asc" } })
        );
        const vehicleFaqs = await safeFindMany(prisma, "vehicle_faqs", () =>
            prisma.vehicleFaq.findMany({ orderBy: { sortOrder: "asc" } })
        );
        const rentals = await safeFindMany(prisma, "rentals", () =>
            prisma.rental.findMany({ orderBy: { createdAt: "asc" } })
        );
        const destinations = await safeFindMany(prisma, "destinations", () =>
            prisma.destination.findMany({ orderBy: { createdAt: "asc" } })
        );
        const heroes = await safeFindMany(prisma, "heroes", () =>
            prisma.hero.findMany({ orderBy: { createdAt: "asc" } })
        );
        const tourDestinations = await safeFindMany(prisma, "tour_destinations", () =>
            prisma.tourDestination.findMany({ orderBy: { sortOrder: "asc" } })
        );
        const siteSettings = await safeFindMany(prisma, "site_settings", () =>
            prisma.siteSetting.findMany()
        );
        const bookings = await safeFindMany(prisma, "bookings", () =>
            prisma.booking.findMany({ orderBy: { createdAt: "asc" } })
        );
        const payments = await safeFindMany(prisma, "payments", () =>
            prisma.payment.findMany({ orderBy: { createdAt: "asc" } })
        );
        const auditLogs = await safeFindMany(prisma, "audit_logs", () =>
            prisma.auditLog.findMany({ orderBy: { createdAt: "asc" } })
        );

        const data = {
            roles,
            permissions,
            rolePermissions,
            menus,
            menuPermissions,
            users,
            sessions,
            verificationRequests,
            customerProfiles,
            vehicles,
            vehicleGalleries,
            vehicleTerms,
            vehicleExcluded,
            vehicleFaqs,
            rentals,
            destinations,
            heroes,
            tourDestinations,
            siteSettings,
            bookings,
            payments,
            auditLogs,
        };

        const counts = Object.fromEntries(
            Object.entries(data).map(([table, rows]) => [table, rows.length])
        );

        const payload = {
            version: 1,
            exportedAt: new Date().toISOString(),
            counts,
            data,
        };

        const backupDir = path.resolve(process.cwd(), "backups");
        await mkdir(backupDir, { recursive: true });

        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const filePath = path.join(backupDir, `swagarent-backup-${timestamp}.json`);

        await writeFile(filePath, JSON.stringify(payload, null, 2), "utf8");

        console.info("[db:backup] Backup berhasil disimpan:", filePath);
        console.info("[db:backup] Ringkasan jumlah baris:", counts);
    } finally {
        await disconnectSeedPrisma();
    }
}

backupDatabase().catch((error: unknown) => {
    console.error("[db:backup] Gagal melakukan backup:", error);
    process.exitCode = 1;
});
