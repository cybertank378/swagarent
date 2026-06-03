// File: next.config.ts

import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const securityHeaders = [
    {
        key: "X-DNS-Prefetch-Control",
        value: "on",
    },

    {
        key: "X-Frame-Options",
        value: "DENY",
    },

    {
        key: "X-Content-Type-Options",
        value: "nosniff",
    },

    {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
    },

    {
        key: "Permissions-Policy",
        value: ["camera=()", "microphone=()", "geolocation=()", "interest-cohort=()"].join(", "),
    },

    {
        key: "Content-Security-Policy",

        value: [
            /* =====================================================
             DEFAULT
            ===================================================== */

            "default-src 'self'",

            "base-uri 'self'",

            "form-action 'self'",

            "object-src 'none'",

            "frame-ancestors 'none'",

            /* =====================================================
             SCRIPTS
            ===================================================== */

            [
                "script-src",
                "'self'",
                "'unsafe-inline'",
                "'unsafe-eval'",
                "https://www.googletagmanager.com",
                "https://www.google-analytics.com",
                "https://ssl.google-analytics.com",
            ].join(" "),

            /* =====================================================
             STYLES
            ===================================================== */

            ["style-src", "'self'", "'unsafe-inline'"].join(" "),

            /* =====================================================
             IMAGES
            ===================================================== */

            ["img-src", "'self'", "data:", "blob:", "https:"].join(" "),

            /* =====================================================
             FONTS
            ===================================================== */

            ["font-src", "'self'", "data:"].join(" "),

            /* =====================================================
             NETWORK REQUESTS
            ===================================================== */

            [
                "connect-src",
                "'self'",
                "ws:",
                "wss:",
                "https://www.googletagmanager.com",
                "https://www.google-analytics.com",
                "https://analytics.google.com",
                "https://www.google.com",
                "https://region1.google-analytics.com",
                "https://stats.g.doubleclick.net",
                "https://*.googleapis.com",
            ].join(" "),

            /* =====================================================
             MEDIA
            ===================================================== */

            "media-src 'self'",

            /* =====================================================
             WEB WORKERS
            ===================================================== */

            "worker-src 'self' blob:",

            /* =====================================================
             GOOGLE MAPS
            ===================================================== */

            [
                "frame-src",
                "'self'",
                "https://www.google.com",
                "https://maps.google.com",
                "https://www.googleusercontent.com",
            ].join(" "),

            /* =====================================================
             HTTPS
            ===================================================== */

            "upgrade-insecure-requests",
        ].join("; "),
    },

    ...(isProd
        ? [
              {
                  key: "Strict-Transport-Security",

                  value: "max-age=63072000; includeSubDomains; preload",
              },
          ]
        : []),
];

const nextConfig: NextConfig = {
    reactStrictMode: true,

    poweredByHeader: false,

    compress: true,

    productionBrowserSourceMaps: false,

    images: {
        loader: "default",

        disableStaticImages: false,

        formats: ["image/avif", "image/webp"],

        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],

        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],

        remotePatterns: [
            {
                protocol: "https",

                hostname: "lh3.googleusercontent.com",

                pathname: "/**",
            },
        ],

        minimumCacheTTL: 60,
    },

    async headers() {
        return [
            {
                source: "/(.*)",

                headers: securityHeaders,
            },

            {
                source: "/_next/image",

                headers: [
                    {
                        key: "Cache-Control",

                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
        ];
    },

    experimental: {
        optimizePackageImports: ["react-icons"],
    },
};

export default nextConfig;
