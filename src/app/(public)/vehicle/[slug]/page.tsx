// Files: src/app/(public)/vehicle/[slug]/page.tsx

import type { Metadata } from "next";

import { buildKeywords, generateSeo, SITE_URL } from "@/libs/seo/seo.config";
import { getSiteSetting } from "@/modules/settings/presentation/server/getSiteSetting";
import { getVehicle } from "@/modules/vehicle/presentation/server/getVehicle";
import { getVehicles } from "@/modules/vehicle/presentation/server/getVehicles";
import VehicleDetailPage from "@/sections/vehicle/pages/VehicleDetailPage";
import JsonLd from "@/shared-ui/components/JsonLd";

interface Props {
    params: Promise<{
        slug: string;
    }>;
}

function toAbsoluteUrl(baseUrl: string, pathOrUrl: string): string {
    if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
    const normalizedPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
    return `${baseUrl}${normalizedPath}`;
}

export async function generateStaticParams() {
    const vehicles = await getVehicles();

    return vehicles.map((vehicle) => ({
        slug: vehicle.slug,
    }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const { slug } = await props.params;
    const [vehicle, setting] = await Promise.all([getVehicle(slug), getSiteSetting()]);

    if (!vehicle) {
        return generateSeo({
            title: "Kendaraan Tidak Ditemukan",
            noIndex: true,
        });
    }

    const baseUrl = (setting.siteUrl || SITE_URL).replace(/\/$/, "");
    const data = vehicle.vehicle;
    const ogImage = toAbsoluteUrl(baseUrl, data.imageBanner);
    const formattedPrice = Number(data.pricePerDay).toLocaleString("id-ID");

    return generateSeo({
        title: `Sewa ${data.name} ${data.location} — Mulai Rp ${formattedPrice}/hari`,
        description: `${data.subtitle}. Transmisi ${data.transmission}, ${data.seats} kursi, bahan bakar ${data.fuel}. Pesan online di ${setting.companyName}.`,
        path: `/vehicle/${slug}`,
        image: ogImage,
        keywords: buildKeywords(
            data.name,
            `Rental ${data.name}`,
            `Sewa ${data.name}`,
            `Rental ${data.name} ${data.location}`,
            `Sewa ${data.name} ${data.location}`,
            `Harga Sewa ${data.name}`,
            data.transmission,
            data.fuel
        ),
    });
}

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const [vehicle, setting] = await Promise.all([getVehicle(slug), getSiteSetting()]);

    if (!vehicle) {
        return (
            <main className="flex min-h-[50vh] items-center justify-center">
                <p>Kendaraan tidak ditemukan</p>
            </main>
        );
    }

    const baseUrl = (setting.siteUrl || SITE_URL).replace(/\/$/, "");
    const pageUrl = `${baseUrl}/vehicle/${vehicle.vehicle.slug}`;
    const absoluteImage = toAbsoluteUrl(baseUrl, vehicle.vehicle.imageBanner);
    const availability =
        vehicle.vehicle.status === "AVAILABLE"
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock";

    const productSchema = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: vehicle.vehicle.name,
        description: vehicle.vehicle.subtitle,
        image: [absoluteImage],
        url: pageUrl,
        brand: {
            "@type": "Brand",
            name: setting.companyName,
        },
        offers: {
            "@type": "Offer",
            url: pageUrl,
            price: vehicle.vehicle.pricePerDay,
            priceCurrency: "IDR",
            availability,
        },
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Beranda",
                item: baseUrl,
            },
            {
                "@type": "ListItem",
                position: 2,
                name: "Armada",
                item: `${baseUrl}/vehicle`,
            },
            {
                "@type": "ListItem",
                position: 3,
                name: vehicle.vehicle.name,
                item: pageUrl,
            },
        ],
    };

    const faqSchema =
        vehicle.faqs.length > 0
            ? {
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
              }
            : null;

    return (
        <>
            <JsonLd data={productSchema} />
            {faqSchema && <JsonLd data={faqSchema} />}
            <JsonLd data={breadcrumbSchema} />
            <VehicleDetailPage vehicle={vehicle} />
        </>
    );
}
