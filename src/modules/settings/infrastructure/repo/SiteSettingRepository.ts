// Files: src/modules/settings/infrastructure/repo/SiteSettingRepository.ts

import { prisma } from "@/libs/prisma";
import {
    DEFAULT_SITE_SETTING,
    type SiteSettingDTO,
    type UpdateSiteSettingRequestDTO,
} from "@/modules/settings/domain/dto/SiteSettingDTO";
import type { SiteSettingRepositoryInterface } from "@/modules/settings/domain/interfaces/SiteSettingRepositoryInterface";

const DEFAULT_ID = "default";

function mapRow(row: {
    id: string;
    companyName: string;
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
    city: string;
    province: string;
    operatingHours: string;
    siteUrl?: string;
    seoTitle?: string;
    seoTitleTemplate?: string;
    seoDescription?: string;
    seoKeywords?: string[];
    ogImage?: string;
    twitterHandle?: string;
    googleSiteVerification?: string;
    googleAnalyticsId?: string;
    googleTagManagerId?: string;
    robotsIndex?: boolean;
    robotsFollow?: boolean;
    updatedAt: Date;
}): SiteSettingDTO {
    return {
        id: row.id,
        companyName: row.companyName,
        email: row.email,
        phone: row.phone,
        whatsapp: row.whatsapp,
        address: row.address,
        city: row.city,
        province: row.province,
        operatingHours: row.operatingHours,
        siteUrl: row.siteUrl ?? DEFAULT_SITE_SETTING.siteUrl,
        seoTitle: row.seoTitle ?? DEFAULT_SITE_SETTING.seoTitle,
        seoTitleTemplate: row.seoTitleTemplate ?? DEFAULT_SITE_SETTING.seoTitleTemplate,
        seoDescription: row.seoDescription ?? DEFAULT_SITE_SETTING.seoDescription,
        seoKeywords: Array.isArray(row.seoKeywords)
            ? row.seoKeywords
            : DEFAULT_SITE_SETTING.seoKeywords,
        ogImage: row.ogImage ?? DEFAULT_SITE_SETTING.ogImage,
        twitterHandle: row.twitterHandle ?? DEFAULT_SITE_SETTING.twitterHandle,
        googleSiteVerification:
            row.googleSiteVerification ?? DEFAULT_SITE_SETTING.googleSiteVerification,
        googleAnalyticsId: row.googleAnalyticsId ?? DEFAULT_SITE_SETTING.googleAnalyticsId,
        googleTagManagerId: row.googleTagManagerId ?? DEFAULT_SITE_SETTING.googleTagManagerId,
        robotsIndex: row.robotsIndex ?? DEFAULT_SITE_SETTING.robotsIndex,
        robotsFollow: row.robotsFollow ?? DEFAULT_SITE_SETTING.robotsFollow,
        updatedAt: row.updatedAt,
    };
}

export class SiteSettingRepository implements SiteSettingRepositoryInterface {
    async get(): Promise<SiteSettingDTO | null> {
        const row = await prisma.siteSetting.findFirst({
            where: { id: DEFAULT_ID },
        });

        return row ? mapRow(row) : null;
    }

    async upsert(payload: UpdateSiteSettingRequestDTO): Promise<SiteSettingDTO> {
        const row = await prisma.siteSetting.upsert({
            where: { id: DEFAULT_ID },
            create: {
                id: DEFAULT_ID,
                ...payload,
            },
            update: {
                ...payload,
            },
        });

        return mapRow(row);
    }
}
