// Files: prisma/seed/seeders/settings.seed.ts

import fs from "node:fs";
import path from "node:path";

import type { PrismaClient } from "@/generated/prisma";
import { logInfo, logSuccess } from "../lib/logger";

interface SiteSettingJson {
    id: string;
    companyName: string;
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
    city: string;
    province: string;
    operatingHours: string;
    siteUrl: string;
    seoTitle: string;
    seoTitleTemplate: string;
    seoDescription: string;
    seoKeywords: string[];
    ogImage: string;
    twitterHandle: string;
    googleSiteVerification: string;
    googleAnalyticsId: string;
    googleTagManagerId: string;
    robotsIndex: boolean;
    robotsFollow: boolean;
}

export async function seedSiteSettings(prisma: PrismaClient): Promise<void> {
    logInfo("Running site settings seeder...");

    const filePath = path.join(process.cwd(), "prisma", "seed", "data", "site-settings.json");
    const setting = JSON.parse(fs.readFileSync(filePath, "utf-8")) as SiteSettingJson;

    await prisma.siteSetting.upsert({
        where: { id: setting.id },
        create: setting,
        update: {
            siteUrl: setting.siteUrl,
            seoTitle: setting.seoTitle,
            seoTitleTemplate: setting.seoTitleTemplate,
            seoDescription: setting.seoDescription,
            seoKeywords: setting.seoKeywords,
            twitterHandle: setting.twitterHandle,
            googleAnalyticsId: setting.googleAnalyticsId,
            googleTagManagerId: setting.googleTagManagerId,
        },
    });

    logSuccess(`Site setting "${setting.id}" ensured`);
}
