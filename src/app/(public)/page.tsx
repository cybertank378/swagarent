// Files: src/app/(public)/page.tsx

import type { Metadata } from "next";

import { generateSeo } from "@/libs/seo/seo.config";
import { getSiteSetting } from "@/modules/settings/presentation/server/getSiteSetting";
import LandingPage from "@/sections/landing/pages/LandingPage";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
    const setting = await getSiteSetting();

    return generateSeo({
        title: setting.seoTitle,
        description: setting.seoDescription,
        path: "/",
        keywords: setting.seoKeywords,
    });
}

export default function HomePage() {
    return <LandingPage />;
}
