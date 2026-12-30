// Files: prisma/seed/seeders/hero.seed.ts

import type { PrismaClient } from "@/generated/prisma";
import heroData from "../data/hero.json";
import { logInfo, logSkip, logSuccess } from "../lib/logger";

export async function seedHeroes(prisma: PrismaClient): Promise<void> {
    logInfo("Running hero carousel seeder...");

    for (const item of heroData) {
        const existing = await prisma.hero.findFirst({
            where: { title: item.title },
            select: { id: true },
        });

        if (existing) {
            logSkip(`Hero slide "${item.title}" already exists`);
            continue;
        }

        await prisma.hero.create({
            data: {
                title: item.title,
                subtitle: item.subtitle,
                imageFront: item.imageFront,
                imageBack: item.imageBack,
                ctaLabel: item.ctaLabel,
                ctaUrl: item.ctaUrl,
            },
        });

        logSuccess(`Hero slide "${item.title}" created`);
    }
}
