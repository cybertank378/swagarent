//Files : src/app/layout.tsx

import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import type React from "react";

import { Toaster } from "react-hot-toast";

import "@/styles/globals.css";

import { createAutoRentalSchema } from "@/libs/seo/schema/autoRentalSchema";
import { createLocalBusinessSchema } from "@/libs/seo/schema/localBusinessSchema";
import { createWebSiteSchema } from "@/libs/seo/schema/websiteSchema";
import { baseMetadata, DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/libs/seo/seo.config";
import { getSiteSetting } from "@/modules/settings/presentation/server/getSiteSetting";
import { OfflineBanner } from "@/sections/error/organisms/OfflineBanner";
import GoogleAnalyticsProvider from "@/shared-ui/components/GoogleAnalyticsProvider";
import GoogleTagManagerProvider from "@/shared-ui/components/GoogleTagManagerProvider";
import JsonLd from "@/shared-ui/components/JsonLd";
import { PwaRegister } from "@/shared-ui/components/PwaRegister";

/* =========================================================
 FONTS
========================================================= */

const plusJakartaSans = Plus_Jakarta_Sans({
    variable: "--font-plus-jakarta",
    subsets: ["latin"],
    weight: ["500", "600", "700", "800"],
    display: "swap",
});

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    display: "swap",
});

/* =========================================================
 METADATA
========================================================= */

export const dynamic = "force-dynamic";

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    viewportFit: "cover",
    themeColor: "#0F172A",
};

export async function generateMetadata(): Promise<Metadata> {
    const setting = await getSiteSetting();
    const siteUrl = setting.siteUrl || SITE_URL;
    const siteName = setting.companyName || SITE_NAME;
    const defaultTitle = setting.seoTitle || `${siteName} - Rental Mobil Jabodetabek`;
    const titleTemplate = setting.seoTitleTemplate || `%s | ${siteName}`;
    const description = setting.seoDescription || baseMetadata.description || "";
    const ogImageUrl = setting.ogImage
        ? setting.ogImage.startsWith("http")
            ? setting.ogImage
            : `${siteUrl}${setting.ogImage}`
        : DEFAULT_OG_IMAGE;

    let metadataBase: URL;
    try {
        metadataBase = new URL(siteUrl);
    } catch {
        metadataBase = new URL(SITE_URL);
    }

    return {
        ...baseMetadata,
        metadataBase,
        applicationName: siteName,
        title: {
            default: defaultTitle,
            template: titleTemplate,
        },
        description,
        keywords:
            Array.isArray(setting.seoKeywords) && setting.seoKeywords.length > 0
                ? setting.seoKeywords
                : baseMetadata.keywords,
        creator: siteName,
        publisher: siteName,
        alternates: {
            canonical: siteUrl,
        },
        robots: {
            index: setting.robotsIndex,
            follow: setting.robotsFollow,
            googleBot: {
                index: setting.robotsIndex,
                follow: setting.robotsFollow,
                "max-video-preview": -1,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
        verification: {
            google: setting.googleSiteVerification || baseMetadata.verification?.google,
        },
        openGraph: {
            ...baseMetadata.openGraph,
            url: siteUrl,
            siteName,
            title: defaultTitle,
            description,
            images: [
                {
                    url: ogImageUrl,
                    width: 1200,
                    height: 630,
                    alt: defaultTitle,
                },
            ],
        },
        twitter: {
            ...baseMetadata.twitter,
            title: defaultTitle,
            description,
            creator: setting.twitterHandle || undefined,
            site: setting.twitterHandle || undefined,
            images: [ogImageUrl],
        },
    };
}

const organizationSchema = {
    "@context": "https://schema.org",

    "@type": "Organization",

    name: SITE_NAME,

    url: SITE_URL,

    logo: `${SITE_URL}/logo.png`,

    sameAs: ["https://www.instagram.com/swagarent2025/"],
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

export default async function RootLayout({ children }: Props) {
    const setting = await getSiteSetting();

    return (
        <html
            lang="id"
            suppressHydrationWarning
            className={`${plusJakartaSans.variable} ${inter.variable}`}
        >
            <body className="min-h-screen overflow-x-hidden bg-alabaster font-sans text-obsidian antialiased">
                <GoogleTagManagerProvider gtmId={setting.googleTagManagerId} />
                <GoogleAnalyticsProvider gaId={setting.googleAnalyticsId} />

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

                    <OfflineBanner />
                    <PwaRegister />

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
