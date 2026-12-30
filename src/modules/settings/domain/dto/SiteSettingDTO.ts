// Files: src/modules/settings/domain/dto/SiteSettingDTO.ts

import { COMPANY } from "@/libs/company/company.config";

export interface SiteSettingDTO {
    id: string;
    companyName: string;
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
    city: string;
    province: string;
    operatingHours: string;
    siteUrl: string;
    seoTitle: string;
    seoTitleTemplate: string;
    seoDescription: string;
    seoKeywords: string[];
    ogImage: string;
    twitterHandle: string;
    googleSiteVerification: string;
    googleAnalyticsId: string;
    googleTagManagerId: string;
    robotsIndex: boolean;
    robotsFollow: boolean;
    updatedAt?: Date;
}

export interface UpdateSiteSettingRequestDTO {
    companyName: string;
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
    city: string;
    province: string;
    operatingHours: string;
    siteUrl: string;
    seoTitle: string;
    seoTitleTemplate: string;
    seoDescription: string;
    seoKeywords: string[];
    ogImage: string;
    twitterHandle: string;
    googleSiteVerification: string;
    googleAnalyticsId: string;
    googleTagManagerId: string;
    robotsIndex: boolean;
    robotsFollow: boolean;
}

export const DEFAULT_SITE_SETTING: SiteSettingDTO = {
    id: "default",
    companyName: COMPANY.name,
    email: COMPANY.email,
    phone: COMPANY.phone,
    whatsapp: COMPANY.whatsapp,
    address: COMPANY.address,
    city: COMPANY.city,
    province: COMPANY.province,
    operatingHours: "08:00 - 22:00 WIB",
    siteUrl: process.env.NEXT_PUBLIC_APP_URL ?? "https://swagarent.id",
    seoTitle: "Swaga Rent - Rental Mobil Jabodetabek",
    seoTitleTemplate: "%s | Swaga Rent",
    seoDescription:
        "Swaga Rent adalah platform rental mobil terpercaya di Jabodetabek dengan layanan sewa kendaraan harian, mingguan, hingga bulanan. Proses cepat, armada lengkap, harga transparan, dan dukungan customer service profesional.",
    seoKeywords: [
        "Swaga Rent",
        "Rental Mobil",
        "Sewa Mobil",
        "Rental Mobil Jakarta",
        "Rental Mobil Jabodetabek",
        "Sewa Mobil Jakarta",
        "Rental Kendaraan",
        "Rental Mobil Murah",
        "Sewa Mobil Harian",
        "Sewa Mobil Bulanan",
        "City Car",
        "Rental Online",
        "Transportasi",
        "Penyewaan Kendaraan",
        "Rental Mobil Terpercaya",
    ],
    ogImage: "",
    twitterHandle: "@swagarent",
    googleSiteVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "",
    googleAnalyticsId: "G-CKPMHRXLQB",
    googleTagManagerId: "GTM-PM2JHQ9K",
    robotsIndex: true,
    robotsFollow: true,
};
