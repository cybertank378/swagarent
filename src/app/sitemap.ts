// Files: src/app/sitemap.ts

import type { MetadataRoute } from "next";

import { SITE_URL } from "@/libs/seo/seo.config";
import { getSiteSetting } from "@/modules/settings/presentation/server/getSiteSetting";
import { getVehicles } from "@/modules/vehicle/presentation/server/getVehicles";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [setting, vehicles] = await Promise.all([getSiteSetting(), getVehicles()]);
    const baseUrl = (setting.siteUrl || SITE_URL).replace(/\/$/, "");

    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}`,
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 1,
        },
        {
            url: `${baseUrl}/vehicle`,
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 0.9,
        },
        {
            url: `${baseUrl}/destination`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.7,
        },
    ];

    const vehicleRoutes: MetadataRoute.Sitemap = vehicles.map((vehicle) => ({
        url: `${baseUrl}/vehicle/${vehicle.slug}`,
        lastModified: vehicle.updatedAt ? new Date(vehicle.updatedAt) : new Date(),
        changeFrequency: "weekly",
        priority: vehicle.isFeatured ? 0.95 : 0.85,
    }));

    return [...staticRoutes, ...vehicleRoutes];
}
