//Files: src/app/sitemap.ts

import type { MetadataRoute } from "next";

import {
    SITE_URL,
} from "@/libs/seo/seo.config";

export default function sitemap(): MetadataRoute.Sitemap {
    const routes = [
        "",
        "/login",
        "/register",
        "/forgot-password",
    ];

    return routes.map(
        (route) => ({
            url: `${SITE_URL}${route}`,

            lastModified:
                new Date(),

            changeFrequency:
                "weekly",

            priority:
                route === ""
                    ? 1
                    : 0.8,
        }),
    );
}