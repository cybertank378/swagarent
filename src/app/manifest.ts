//Files: src/app/manifest.ts

import type { MetadataRoute } from "next";

import {
    SITE_NAME,
    SITE_DESCRIPTION,
} from "@/libs/seo/seo.config";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: SITE_NAME,

        short_name:
            "SwagaRent",

        description:
        SITE_DESCRIPTION,

        start_url: "/",

        scope: "/",

        display: "standalone",

        orientation:
            "portrait",

        background_color:
            "#020617",

        theme_color:
            "#020617",

        lang: "id-ID",

        categories: [
            "automotive",
            "transportation",
            "rental",
        ],

        icons: [
            {
                src: "/icon-192x192.png",

                sizes:
                    "192x192",

                type: "image/png",
            },

            {
                src: "/icon-512x512.png",

                sizes:
                    "512x512",

                type: "image/png",
            },

            {
                src: "/apple-touch-icon.png",

                sizes:
                    "180x180",

                type: "image/png",
            },
        ],
    };
}