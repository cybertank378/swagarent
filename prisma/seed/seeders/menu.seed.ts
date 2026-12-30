// Files: prisma/seed/seeders/menu.seed.ts

import type { PrismaClient } from "@/generated/prisma";
import menuData from "../data/menus.json";
import { logInfo, logSkip, logSuccess } from "../lib/logger";

export async function seedMenus(prisma: PrismaClient): Promise<void> {
    logInfo("Running menu seeder...");

    for (const item of menuData) {
        const existing = await prisma.menu.findUnique({
            where: { code: item.code },
            select: { id: true },
        });

        if (existing) {
            logSkip(`Menu "${item.code}" already exists`);
            continue;
        }

        await prisma.menu.create({
            data: {
                code: item.code,
                label: item.label,
                path: item.path,
                icon: item.icon,
                sortOrder: item.sortOrder,
            },
        });

        logSuccess(`Menu "${item.label}" (${item.code}) created`);
    }
}
