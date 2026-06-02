//Files : src/app/layout.tsx

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import type React from "react";

import { Toaster } from "react-hot-toast";

import "@/styles/globals.css";

import { createAutoRentalSchema } from "@/libs/seo/schema/autoRentalSchema";
import { createLocalBusinessSchema } from "@/libs/seo/schema/localBusinessSchema";
import { createWebSiteSchema } from "@/libs/seo/schema/websiteSchema";
import { baseMetadata, SITE_NAME, SITE_URL } from "@/libs/seo/seo.config";
import GoogleAnalyticsProvider from "@/shared/component/GoogleAnalyticsProvider";
import GoogleTagManagerProvider from "@/shared/component/GoogleTagManagerProvider";
import JsonLd from "@/shared/component/JsonLd";

/* =========================================================
 FONTS
========================================================= */

const geistSans = Geist({
    variable: "--font-geist-sans",

    subsets: ["latin"],

    display: "swap",
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",

    subsets: ["latin"],

    display: "swap",
});

/* =========================================================
 METADATA
========================================================= */

export const metadata: Metadata = baseMetadata;

const organizationSchema = {
    "@context": "https://schema.org",

    "@type": "Organization",

    name: SITE_NAME,

    url: SITE_URL,

    logo: `${SITE_URL}/logo.png`,
};

const websiteSchema = createWebSiteSchema();

const autoRentalSchema = createAutoRentalSchema();

const localBusinessSchema = createLocalBusinessSchema();

/* =========================================================
 ROOT LAYOUT
========================================================= */

interface Props {
    children: React.ReactNode;
}

export default function RootLayout({ children }: Props) {
    return (
        <html
            lang="id"
            suppressHydrationWarning
            className={`${geistSans.variable} ${geistMono.variable}`}
        >
            <body className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground antialiased">
                <GoogleTagManagerProvider />
                <GoogleAnalyticsProvider />

                <JsonLd data={organizationSchema} />
                <JsonLd data={websiteSchema} />
                <JsonLd data={autoRentalSchema} />
                <JsonLd data={localBusinessSchema} />

                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <div id="root" className="relative flex min-h-screen flex-col">
                        {children}
                    </div>

                    <Toaster
                        position="top-right"
                        gutter={12}
                        containerStyle={{
                            top: 20,
                            right: 20,
                        }}
                        toastOptions={{
                            duration: 4000,
                            style: {
                                borderRadius: "14px",
                                fontSize: "14px",
                                padding: "14px 16px",
                            },
                        }}
                    />
                </ThemeProvider>
            </body>
        </html>
    );
}
