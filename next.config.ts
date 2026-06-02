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

    // CSP sangat penting
    {
        key: "Content-Security-Policy",
        value: [
            "default-src 'self'",
            "base-uri 'self'",
            "form-action 'self'",
            "frame-ancestors 'none'",
            "object-src 'none'",

            "script-src 'self' 'unsafe-inline' 'unsafe-eval'",

            "style-src 'self' 'unsafe-inline'",

            "img-src 'self' data: blob: https:",

            "font-src 'self' data:",

            "connect-src 'self' ws: wss: https:",

            "media-src 'self'",

            "worker-src 'self' blob:",

            "frame-src 'self' https://www.google.com https://maps.google.com https://www.googleusercontent.com",
            "frame-ancestors 'self' https://www.google.com https://maps.google.com https://www.googleusercontent.com",
            "connect-src 'self' https://*.googleapis.com https:",

            "upgrade-insecure-requests",
        ].join("; "),
    },

    // HTTPS only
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
            {
                protocol: "https",
                hostname: "swagarent.id",
                pathname: "/assets/**",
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
