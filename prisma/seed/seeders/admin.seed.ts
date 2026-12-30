// Files: prisma/seed/seeders/admin.seed.ts

import type { PrismaClient } from "@/generated/prisma";
import { logInfo, logSkip, logSuccess } from "../lib/logger";
import { hashSeedPassword } from "../lib/password";

const ADMIN_ROLE_CODE = "ADMIN";
const CUSTOMER_ROLE_CODE = "CUSTOMER";

export async function seedAdminAccount(prisma: PrismaClient): Promise<void> {
    logInfo("Running roles & superadmin seeder...");

    // Ensure official RBAC roles exist
    const adminRole = await prisma.role.upsert({
        where: { code: ADMIN_ROLE_CODE },
        update: {},
        create: {
            code: ADMIN_ROLE_CODE,
            name: "Administrator",
            description: "Akses penuh manajemen armada, destinasi, booking, user, dan pengaturan.",
        },
    });

    await prisma.role.upsert({
        where: { code: CUSTOMER_ROLE_CODE },
        update: {},
        create: {
            code: CUSTOMER_ROLE_CODE,
            name: "Customer",
            description: "Akses pelanggan untuk booking, profil, dan dokumen verifikasi pribadi.",
        },
    });

    const email = (process.env.SEED_ADMIN_EMAIL ?? "admin@swagarent.com").trim().toLowerCase();
    const existing = await prisma.user.findUnique({
        where: { email },
        select: { id: true, roleId: true },
    });

    if (existing) {
        if (existing.roleId !== adminRole.id) {
            await prisma.user.update({
                where: { id: existing.id },
                data: { roleId: adminRole.id, isActive: true },
            });
            logSuccess(`Existing user "${email}" promoted to ADMIN`);
        } else {
            logSkip(`Admin user "${email}" already exists`);
        }
        return;
    }

    const plainPassword = process.env.SEED_ADMIN_PASSWORD;
    if (!plainPassword && process.env.NODE_ENV === "production") {
        throw new Error(
            "SEED_ADMIN_PASSWORD wajib disetel saat menjalankan seeding di lingkungan produksi."
        );
    }

    const passwordHash = await hashSeedPassword(plainPassword ?? "SwagaAdmin2026!");

    await prisma.user.create({
        data: {
            name: "Super Admin Swagarent",
            email,
            password: passwordHash,
            roleId: adminRole.id,
            emailVerified: new Date(),
            isActive: true,
        },
    });

    logSuccess(`Admin user "${email}" created (role: ADMIN)`);
}
