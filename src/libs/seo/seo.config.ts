//Files: src/libs/seo/seo.config.ts

import type { Metadata } from "next";

/* =========================================================
 ENV
 ========================================================= */

export const SITE_NAME =
    "Swaga Rent";

export const SITE_URL =
    process.env
        .NEXT_PUBLIC_SITE_URL ??
    "https://www.swagarent.id";

export const SITE_DESCRIPTION =
    "Swaga Rent adalah platform rental mobil terpercaya di Jabodetabek dengan layanan sewa kendaraan harian, mingguan, hingga bulanan. Proses cepat, armada lengkap, harga transparan, dan dukungan customer service profesional.";

export const GSC_VERIFICATION =
    process.env
        .NEXT_PUBLIC_GSC_VERIFICATION;

/* =========================================================
 DEFAULT OG IMAGE
 ========================================================= */

export const DEFAULT_OG_IMAGE =
    `${SITE_URL}/og`;

/* =========================================================
 BASE METADATA
 ========================================================= */

export const baseMetadata: Metadata =
    {
        metadataBase:
            new URL(
                SITE_URL,
            ),

        applicationName:
        SITE_NAME,

        title: {
            default:
                "Swaga Rent - Rental Mobil Jabodetabek",

            template:
                "%s | Swaga Rent",
        },

        description:
        SITE_DESCRIPTION,

        keywords: [
            "Swaga Rent",
            "Rental Mobil",
            "Sewa Mobil",
            "Rental Mobil Jakarta",
            "Rental Mobil Jabodetabek",
            "Sewa Mobil Jakarta",
            "Rental Kendaraan",
            "Rental Mobil Murah",
            "Sewa Mobil Harian",
            "Sewa Mobil Bulanan",
            "City Car",
            "Rental Online",
            "Transportasi",
            "Penyewaan Kendaraan",
            "Rental Mobil Terpercaya",
        ],

        category:
            "transportation",

        creator:
            "Swaga Rent",

        publisher:
            "Swaga Rent",

        alternates: {
            canonical:
            SITE_URL,
        },

        robots: {
            index: true,
            follow: true,

            googleBot: {
                index: true,
                follow: true,
                "max-video-preview":
                    -1,
                "max-image-preview":
                    "large",
                "max-snippet":
                    -1,
            },
        },

        verification: {
            google:
                GSC_VERIFICATION ||
                undefined,
        },

        openGraph: {
            type: "website",

            url: SITE_URL,

            siteName:
            SITE_NAME,

            title:
                "Swaga Rent - Rental Mobil Jabodetabek",

            description:
            SITE_DESCRIPTION,

            locale:
                "id_ID",

            countryName:
                "Indonesia",

            images: [
                {
                    url: DEFAULT_OG_IMAGE,

                    width: 1200,

                    height: 630,

                    alt: "Swaga Rent - Rental Mobil Jabodetabek",
                },
            ],
        },

        twitter: {
            card: "summary_large_image",

            title:
                "Swaga Rent - Rental Mobil Jabodetabek",

            description:
            SITE_DESCRIPTION,

            creator:
                "@swagarent",

            site:
                "@swagarent",

            images: [
                DEFAULT_OG_IMAGE,
            ],
        },

        icons: {
            icon: [
                {
                    url: "/favicon.ico",
                },
            ],

            shortcut: [
                {
                    url: "/favicon.ico",
                },
            ],

            apple: [
                {
                    url: "/apple-touch-icon.png",
                    sizes:
                        "180x180",
                    type: "image/png",
                },
            ],
        },

        appleWebApp: {
            title:
            SITE_NAME,

            statusBarStyle:
                "default",

            capable: true,
        },

        formatDetection: {
            email: false,
            address: false,
            telephone: false,
        },
    };

/* =========================================================
 SEO HELPERS
 ========================================================= */

interface GenerateSeoParams {
    title?: string;

    description?: string;

    path?: string;

    image?: string;

    keywords?: string[];
}

/**
 * =========================================================
 GENERATE SEO
 * =========================================================
 */

export function generateSeo(
    params?: GenerateSeoParams,
): Metadata {
    const title =
        params?.title ??
        "Swaga Rent";

    const description =
        params?.description ??
        SITE_DESCRIPTION;

    const path =
        params?.path ?? "";

    const image =
        params?.image ??
        DEFAULT_OG_IMAGE;

    const keywords = [
        ...(baseMetadata.keywords as string[]),

        ...(params?.keywords ??
            []),
    ];

    const url = `${SITE_URL}${path}`;

    return {
        title,

        description,

        keywords,

        alternates: {
            canonical:
            url,
        },

        openGraph: {
            title,

            description,

            url,

            type: "website",

            siteName:
            SITE_NAME,

            images: [
                {
                    url: image,

                    width: 1200,

                    height: 630,

                    alt: title,
                },
            ],
        },

        twitter: {
            card: "summary_large_image",

            title,

            description,

            images: [image],
        },
    };
}