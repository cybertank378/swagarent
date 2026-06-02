// Files: src/libs/seo/schema/autoRentalSchema.ts

import { COMPANY } from "@/libs/company/company.config";

export function createAutoRentalSchema() {
    return {
        "@context": "https://schema.org",

        "@type": "AutoRental",

        name: COMPANY.name,

        url: COMPANY.url,

        email: COMPANY.email || undefined,

        telephone: COMPANY.phone || undefined,
    };
}
