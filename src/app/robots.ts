// Files: src/app/robots.ts

import type { MetadataRoute } from "next";

import { SITE_URL } from "@/libs/seo/seo.config";
import { getSiteSetting } from "@/modules/settings/presentation/server/getSiteSetting";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
    const setting = await getSiteSetting();
    const baseUrl = (setting.siteUrl || SITE_URL).replace(/\/$/, "");

    if (!setting.robotsIndex) {
        return {
            rules: [{ userAgent: "*", disallow: "/" }],
            sitemap: `${baseUrl}/sitemap.xml`,
            host: baseUrl,
        };
    }

    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: [
                    "/api/",
                    "/admin/",
                    "/dashboard/",
                    "/protected/",
                    "/login",
                    "/register",
                    "/forgot-password",
                    "/reset-password",
                    "/verify-email",
                    "/change-password",
                    "/forbidden",
                    "/unauthorized",
                    "/bad-request",
                    "/too-many-requests",
                    "/maintenance",
                ],
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
        host: baseUrl,
    };
}
