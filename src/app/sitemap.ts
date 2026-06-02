// Files: src/app/sitemap.ts

import type { MetadataRoute } from "next";

import { SITE_URL } from "@/libs/seo/seo.config";
import { getVehicles } from "@/modules/vehicle/presentation/server/getVehicles";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const routes = ["", "/contact", "/destination", "/vehicle"];

    const staticRoutes = routes.map((route) => ({
        url: `${SITE_URL}${route}`,

        lastModified: new Date(),

        changeFrequency: "weekly" as const,

        priority: route === "" ? 1 : 0.8,
    }));

    const vehicles = await getVehicles();

    const vehicleRoutes = vehicles.map((vehicle) => ({
        url: `${SITE_URL}/vehicle/${vehicle.slug}`,

        lastModified: vehicle.updatedAt ? new Date(vehicle.updatedAt) : new Date(),

        changeFrequency: "weekly" as const,

        priority: 0.9,
    }));

    return [
        ...staticRoutes,

        ...vehicleRoutes,
    ];
}
