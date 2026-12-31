// Files: src/app/manifest.ts

import type { MetadataRoute } from "next";

import { SITE_DESCRIPTION, SITE_NAME } from "@/libs/seo/seo.config";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: SITE_NAME,
        short_name: "SwagaRent",
        description: SITE_DESCRIPTION,
        id: "/",
        start_url: "/",
        scope: "/",
        display: "standalone",
        display_override: ["standalone", "minimal-ui"],
        orientation: "portrait",
        background_color: "#F8FAFC",
        theme_color: "#0F172A",
        lang: "id-ID",
        categories: ["automotive", "transportation", "travel"],
        icons: [
            {
                src: "/apple-touch-icon.png",
                sizes: "180x180",
                type: "image/png",
                purpose: "any",
            },
            {
                src: "/assets/logo/logo.png",
                sizes: "512x512",
                type: "image/png",
                purpose: "any",
            },
        ],
        shortcuts: [
            {
                name: "Lihat Armada",
                short_name: "Armada",
                url: "/vehicle",
            },
            {
                name: "Paket Destinasi",
                short_name: "Destinasi",
                url: "/destination",
            },
            {
                name: "Hubungi Kami",
                short_name: "Kontak",
                url: "/contact",
            },
        ],
    };
}
