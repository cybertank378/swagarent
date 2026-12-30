// Files: prisma/seed/restore-db.ts

import "dotenv/config";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { createInterface } from "node:readline/promises";

import { Prisma } from "@/generated/prisma";
import { disconnectSeedPrisma, prisma } from "./lib/prisma";

interface BackupPayload {
    readonly version: number;
    readonly exportedAt: string;
    readonly data: {
        readonly roles?: Prisma.RoleCreateManyInput[];
        readonly permissions?: Prisma.PermissionCreateManyInput[];
        readonly rolePermissions?: Prisma.RolePermissionCreateManyInput[];
        readonly menus?: Prisma.MenuCreateManyInput[];
        readonly menuPermissions?: Prisma.MenuPermissionCreateManyInput[];
        readonly users?: Prisma.UserCreateManyInput[];
        readonly sessions?: Prisma.SessionCreateManyInput[];
        readonly verificationRequests?: Prisma.VerificationRequestCreateManyInput[];
        readonly customerProfiles?: Prisma.CustomerProfileCreateManyInput[];
        readonly vehicles?: Prisma.VehicleCreateManyInput[];
        readonly vehicleGalleries?: Prisma.VehicleGalleryCreateManyInput[];
        readonly vehicleTerms?: Prisma.VehicleTermCreateManyInput[];
        readonly vehicleExcluded?: Prisma.VehicleExcludedCreateManyInput[];
        readonly vehicleFaqs?: Prisma.VehicleFaqCreateManyInput[];
        readonly rentals?: Prisma.RentalCreateManyInput[];
        readonly destinations?: Prisma.DestinationCreateManyInput[];
        readonly heroes?: Prisma.HeroCreateManyInput[];
        readonly tourDestinations?: Prisma.TourDestinationCreateManyInput[];
        readonly siteSettings?: Prisma.SiteSettingCreateManyInput[];
        readonly bookings?: Prisma.BookingCreateManyInput[];
        readonly payments?: Prisma.PaymentCreateManyInput[];
        readonly auditLogs?: Array<Record<string, unknown>>;
    };
}

function toNullableJsonInput(
    value: unknown
): Prisma.NullableJsonNullValueInput | Prisma.InputJsonValue {
    if (value === null || value === undefined) {
        return Prisma.JsonNull;
    }
    return value as Prisma.InputJsonValue;
}

async function resolveRestoreOptions(): Promise<{
    readonly filePath: string;
    readonly isClean: boolean;
}> {
    const args = process.argv.slice(2);
    const cliClean = args.includes("--clean");
    const cliLatest = args.includes("--latest");
    const cliFile = args.find((arg) => !arg.startsWith("--"));

    if (cliFile) {
        return {
            filePath: path.resolve(process.cwd(), cliFile),
            isClean: cliClean,
        };
    }

    const backupDir = path.resolve(process.cwd(), "backups");
    let entries: string[] = [];

    try {
        entries = await readdir(backupDir);
    } catch {
        throw new Error(
            "Folder backups/ belum ditemukan. Jalankan `npm run db:backup` terlebih dahulu."
        );
    }

    const jsonFiles = entries.filter((name) => name.endsWith(".json"));
    if (jsonFiles.length === 0) {
        throw new Error(
            "Tidak ada file backup (.json) di folder backups/. Jalankan `npm run db:backup` terlebih dahulu."
        );
    }

    const withStats = await Promise.all(
        jsonFiles.map(async (name) => {
            const fullPath = path.join(backupDir, name);
            const info = await stat(fullPath);
            return { name, fullPath, mtimeMs: info.mtimeMs };
        })
    );

    withStats.sort((a, b) => b.mtimeMs - a.mtimeMs);
    const recentFiles = withStats.slice(0, 10);

    if (cliLatest || !process.stdin.isTTY) {
        const latestFile = recentFiles[0];
        if (!latestFile) {
            throw new Error("File backup terbaru tidak ditemukan.");
        }
        return {
            filePath: latestFile.fullPath,
            isClean: cliClean,
        };
    }

    console.info("\nDaftar file backup tersedia:");
    recentFiles.forEach((file, idx) => {
        const tag = idx === 0 ? " (terbaru)" : "";
        console.info(`  [${idx + 1}] ${file.name}${tag}`);
    });

    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    try {
        const pickAnswer = await rl.question("\nPilih nomor file backup [1]: ");
        const trimmedPick = pickAnswer.trim();
        const selectedIndex = trimmedPick.length > 0 ? Number.parseInt(trimmedPick, 10) - 1 : 0;

        if (
            Number.isNaN(selectedIndex) ||
            selectedIndex < 0 ||
            selectedIndex >= recentFiles.length
        ) {
            throw new Error("Nomor pilihan file backup tidak valid.");
        }

        const selectedFile = recentFiles[selectedIndex];
        if (!selectedFile) {
            throw new Error("File backup tidak ditemukan.");
        }

        let isClean = cliClean;
        if (!cliClean) {
            const cleanAnswer = await rl.question(
                "Hapus seluruh data lama sebelum restore (--clean)? (y/N) [N]: "
            );
            const normalized = cleanAnswer.trim().toLowerCase();
            isClean = normalized === "y" || normalized === "yes";
        }

        return {
            filePath: selectedFile.fullPath,
            isClean,
        };
    } finally {
        rl.close();
    }
}

async function restoreDatabase(): Promise<void> {
    const { filePath, isClean } = await resolveRestoreOptions();
    const rawContent = await readFile(filePath, "utf8");
    const payload = JSON.parse(rawContent) as BackupPayload;
    const { data } = payload;

    try {
        const existingTableRows = await prisma.$queryRaw<Array<{ table_name: string }>>`
            SELECT table_name
            FROM information_schema.tables
            WHERE table_schema = current_schema()
              AND table_type = 'BASE TABLE'
        `;
        const existingTables = new Set(existingTableRows.map((row) => row.table_name));
        const skippedTables = new Set<string>();

        const hasTable = (tableName: string): boolean => {
            if (existingTables.has(tableName)) {
                return true;
            }
            skippedTables.add(tableName);
            return false;
        };

        await prisma.$transaction(
            async (tx) => {
                if (isClean) {
                    console.info("[db:restore] Mode --clean aktif: menghapus data lama...");
                    if (hasTable("audit_logs")) await tx.auditLog.deleteMany();
                    if (hasTable("payments")) await tx.payment.deleteMany();
                    if (hasTable("bookings")) await tx.booking.deleteMany();
                    if (hasTable("destinations")) await tx.destination.deleteMany();
                    if (hasTable("rentals")) await tx.rental.deleteMany();
                    if (hasTable("vehicle_faqs")) await tx.vehicleFaq.deleteMany();
                    if (hasTable("vehicle_excluded")) await tx.vehicleExcluded.deleteMany();
                    if (hasTable("vehicle_terms")) await tx.vehicleTerm.deleteMany();
                    if (hasTable("vehicle_galleries")) await tx.vehicleGallery.deleteMany();
                    if (hasTable("vehicles")) await tx.vehicle.deleteMany();
                    if (hasTable("customer_profiles")) await tx.customerProfile.deleteMany();
                    if (hasTable("verification_requests")) {
                        await tx.verificationRequest.deleteMany();
                    }
                    if (hasTable("sessions")) await tx.session.deleteMany();
                    if (hasTable("users")) await tx.user.deleteMany();
                    if (hasTable("menu_permissions")) await tx.menuPermission.deleteMany();
                    if (hasTable("menus")) await tx.menu.deleteMany();
                    if (hasTable("role_permissions")) await tx.rolePermission.deleteMany();
                    if (hasTable("permissions")) await tx.permission.deleteMany();
                    if (hasTable("roles")) await tx.role.deleteMany();
                    if (hasTable("heroes")) await tx.hero.deleteMany();
                    if (hasTable("tour_destinations")) await tx.tourDestination.deleteMany();
                    if (hasTable("site_settings")) await tx.siteSetting.deleteMany();
                }

                if (data.roles?.length && hasTable("roles")) {
                    await tx.role.createMany({ data: data.roles, skipDuplicates: true });
                }
                if (data.permissions?.length && hasTable("permissions")) {
                    await tx.permission.createMany({
                        data: data.permissions,
                        skipDuplicates: true,
                    });
                }
                if (data.rolePermissions?.length && hasTable("role_permissions")) {
                    await tx.rolePermission.createMany({
                        data: data.rolePermissions,
                        skipDuplicates: true,
                    });
                }
                if (data.menus?.length && hasTable("menus")) {
                    const parents = data.menus.filter((m) => !m.parentId);
                    const children = data.menus.filter((m) => Boolean(m.parentId));
                    if (parents.length > 0) {
                        await tx.menu.createMany({ data: parents, skipDuplicates: true });
                    }
                    if (children.length > 0) {
                        await tx.menu.createMany({ data: children, skipDuplicates: true });
                    }
                }
                if (data.menuPermissions?.length && hasTable("menu_permissions")) {
                    await tx.menuPermission.createMany({
                        data: data.menuPermissions,
                        skipDuplicates: true,
                    });
                }
                if (data.users?.length && hasTable("users")) {
                    await tx.user.createMany({ data: data.users, skipDuplicates: true });
                }
                if (data.sessions?.length && hasTable("sessions")) {
                    await tx.session.createMany({ data: data.sessions, skipDuplicates: true });
                }
                if (data.verificationRequests?.length && hasTable("verification_requests")) {
                    await tx.verificationRequest.createMany({
                        data: data.verificationRequests,
                        skipDuplicates: true,
                    });
                }
                if (data.customerProfiles?.length && hasTable("customer_profiles")) {
                    await tx.customerProfile.createMany({
                        data: data.customerProfiles,
                        skipDuplicates: true,
                    });
                }
                if (data.vehicles?.length && hasTable("vehicles")) {
                    await tx.vehicle.createMany({ data: data.vehicles, skipDuplicates: true });
                }
                if (data.vehicleGalleries?.length && hasTable("vehicle_galleries")) {
                    await tx.vehicleGallery.createMany({
                        data: data.vehicleGalleries,
                        skipDuplicates: true,
                    });
                }
                if (data.vehicleTerms?.length && hasTable("vehicle_terms")) {
                    await tx.vehicleTerm.createMany({
                        data: data.vehicleTerms,
                        skipDuplicates: true,
                    });
                }
                if (data.vehicleExcluded?.length && hasTable("vehicle_excluded")) {
                    await tx.vehicleExcluded.createMany({
                        data: data.vehicleExcluded,
                        skipDuplicates: true,
                    });
                }
                if (data.vehicleFaqs?.length && hasTable("vehicle_faqs")) {
                    await tx.vehicleFaq.createMany({
                        data: data.vehicleFaqs,
                        skipDuplicates: true,
                    });
                }
                if (data.rentals?.length && hasTable("rentals")) {
                    await tx.rental.createMany({ data: data.rentals, skipDuplicates: true });
                }
                if (data.destinations?.length && hasTable("destinations")) {
                    await tx.destination.createMany({
                        data: data.destinations,
                        skipDuplicates: true,
                    });
                }
                if (data.heroes?.length && hasTable("heroes")) {
                    await tx.hero.createMany({ data: data.heroes, skipDuplicates: true });
                }
                if (data.tourDestinations?.length && hasTable("tour_destinations")) {
                    await tx.tourDestination.createMany({
                        data: data.tourDestinations,
                        skipDuplicates: true,
                    });
                }
                if (data.siteSettings?.length && hasTable("site_settings")) {
                    await tx.siteSetting.createMany({
                        data: data.siteSettings,
                        skipDuplicates: true,
                    });
                }
                if (data.bookings?.length && hasTable("bookings")) {
                    await tx.booking.createMany({ data: data.bookings, skipDuplicates: true });
                }
                if (data.payments?.length && hasTable("payments")) {
                    await tx.payment.createMany({ data: data.payments, skipDuplicates: true });
                }
                if (data.auditLogs?.length && hasTable("audit_logs")) {
                    await tx.auditLog.createMany({
                        data: data.auditLogs.map((item) => ({
                            ...(item as unknown as Prisma.AuditLogCreateManyInput),
                            oldData: toNullableJsonInput(item.oldData),
                            newData: toNullableJsonInput(item.newData),
                        })),
                        skipDuplicates: true,
                    });
                }
            },
            { maxWait: 30_000, timeout: 120_000 }
        );

        if (skippedTables.size > 0) {
            console.warn(
                `[db:restore] Tabel berikut belum ada di database sehingga dilewati: ${Array.from(skippedTables).join(", ")}`
            );
        }

        console.info(
            `\n[db:restore] Restore selesai dari: ${path.basename(filePath)} (${payload.exportedAt}).`
        );
    } finally {
        await disconnectSeedPrisma();
    }
}

restoreDatabase().catch((error: unknown) => {
    console.error("[db:restore] Gagal melakukan restore:", error);
    process.exitCode = 1;
});
