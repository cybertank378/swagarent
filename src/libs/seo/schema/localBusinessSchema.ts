// Files: src/libs/seo/schema/localBusinessSchema.ts

import { COMPANY } from "@/libs/company/company.config";

export function createLocalBusinessSchema() {
    return {
        "@context": "https://schema.org",

        "@type": "LocalBusiness",

        name: COMPANY.name,

        url: COMPANY.url,

        telephone: COMPANY.phone || undefined,

        email: COMPANY.email || undefined,

        address: {
            "@type": "PostalAddress",

            streetAddress: COMPANY.address || undefined,

            addressLocality: COMPANY.city || undefined,

            addressRegion: COMPANY.province || undefined,

            postalCode: COMPANY.postalCode || undefined,

            addressCountry: COMPANY.country,
        },

        geo:
            COMPANY.latitude && COMPANY.longitude
                ? {
                      "@type": "GeoCoordinates",

                      latitude: COMPANY.latitude,

                      longitude: COMPANY.longitude,
                  }
                : undefined,
    };
}
