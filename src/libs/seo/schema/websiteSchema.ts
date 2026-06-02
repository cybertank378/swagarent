// Files: src/libs/seo/schema/websiteSchema.ts

import { COMPANY } from "@/libs/company/company.config";

export function createWebSiteSchema() {
    return {
        "@context": "https://schema.org",

        "@type": "WebSite",

        name: COMPANY.name,

        url: COMPANY.url,
    };
}
