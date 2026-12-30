// Files: prisma/seed/seeders/destination.seed.ts

import fs from "node:fs";
import path from "node:path";

import type { PrismaClient } from "@/generated/prisma";
import { logInfo, logSkip, logSuccess } from "../lib/logger";

interface DestinationJson {
    title: string;
    image: string;
    highlights: string[];
    sortOrder: number;
    isActive: boolean;
}

export async function seedDestinations(prisma: PrismaClient): Promise<void> {
    logInfo("Running destination seeder...");

    const filePath = path.join(process.cwd(), "prisma", "seed", "data", "destinations.json");
    const destinations = JSON.parse(fs.readFileSync(filePath, "utf-8")) as DestinationJson[];

    for (const item of destinations) {
        const exists = await prisma.tourDestination.findFirst({
            where: { title: item.title },
            select: { id: true },
        });

        if (exists) {
            logSkip(`Destination "${item.title}" already exists`);
            continue;
        }

        await prisma.tourDestination.create({
            data: {
                title: item.title,
                image: item.image,
                highlights: item.highlights,
                sortOrder: item.sortOrder,
                isActive: item.isActive,
            },
        });

        logSuccess(`Destination "${item.title}" created`);
    }
}
