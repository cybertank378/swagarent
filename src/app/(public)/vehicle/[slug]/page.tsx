// Files: src/app/(public)/vehicle/[slug]/page.tsx

import type { Metadata } from "next";

import { buildKeywords, generateSeo, SITE_URL } from "@/libs/seo/seo.config";
import { getVehicle } from "@/modules/vehicle/presentation/server/getVehicle";
import { getVehicles } from "@/modules/vehicle/presentation/server/getVehicles";
import VehicleDetailPage from "@/sections/vehicle/pages/VehicleDetailPage";
import JsonLd from "@/shared/component/JsonLd";

/* =========================================================
 TYPES
========================================================= */

interface Props {
    params: Promise<{
        slug: string;
    }>;
}

/* =========================================================
 STATIC PARAMS
========================================================= */

export async function generateStaticParams() {
    const vehicles = await getVehicles();

    return vehicles.map((vehicle) => ({
        slug: vehicle.slug,
    }));
}

/* =========================================================
 METADATA
========================================================= */

export async function generateMetadata(props: Props): Promise<Metadata> {
    const { slug } = await props.params;

    const vehicle = await getVehicle(slug);

    if (!vehicle) {
        return generateSeo({
            title: "Kendaraan Tidak Ditemukan",

            noIndex: true,
        });
    }

    const data = vehicle.vehicle;

    return generateSeo({
        title: `Rental ${data.name}`,

        description: data.subtitle,

        path: `/vehicle/${slug}`,

        keywords: buildKeywords(
            data.name,

            `Rental ${data.name}`,

            `Sewa ${data.name}`,

            `Rental ${data.name} ${data.location}`,

            `Sewa ${data.name} ${data.location}`,

            data.transmission,

            data.fuel
        ),
    });
}

/* =========================================================
 PAGE
========================================================= */

export default async function Page({ params }: Props) {
    const { slug } = await params;

    const vehicle = await getVehicle(slug);

    if (!vehicle) {
        return (
            <main className="flex min-h-[50vh] items-center justify-center">
                <p>Kendaraan tidak ditemukan</p>
            </main>
        );
    }

    const productSchema = {
        "@context": "https://schema.org",

        "@type": "Product",

        name: vehicle.vehicle.name,

        description: vehicle.vehicle.subtitle,

        image: vehicle.vehicle.imageBanner,

        offers: {
            "@type": "Offer",

            price: vehicle.vehicle.pricePerDay,

            priceCurrency: "IDR",
        },
    };

    const faqSchema = {
        "@context": "https://schema.org",

        "@type": "FAQPage",

        mainEntity: vehicle.faqs.map((faq) => ({
            "@type": "Question",

            name: faq.question,

            acceptedAnswer: {
                "@type": "Answer",

                text: faq.answer,
            },
        })),
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",

        "@type": "BreadcrumbList",

        itemListElement: [
            {
                "@type": "ListItem",

                position: 1,

                name: "Home",

                item: SITE_URL,
            },

            {
                "@type": "ListItem",

                position: 2,

                name: "Vehicle",

                item: `${SITE_URL}/vehicle`,
            },

            {
                "@type": "ListItem",

                position: 3,

                name: vehicle.vehicle.name,

                item: `${SITE_URL}/vehicle/${vehicle.vehicle.slug}`,
            },
        ],
    };

    return (
        <>
            <JsonLd data={productSchema} />

            <JsonLd data={faqSchema} />

            <JsonLd data={breadcrumbSchema} />

            <VehicleDetailPage vehicle={vehicle} />
        </>
    );
}
