//Files: src/app/robots.ts

import type { MetadataRoute } from "next";

import {
    SITE_URL,
} from "@/libs/seo/seo.config";

export default function robots(): MetadataRoute.Robots {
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
                ],
            },
        ],

        sitemap: `${SITE_URL}/sitemap.xml`,

        host: SITE_URL,
    };
}