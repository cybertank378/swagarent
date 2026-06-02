// Files: src/app/(public)/page.tsx

import type { Metadata } from "next";

import { generateSeo } from "@/libs/seo/seo.config";

import LandingPage from "@/sections/landing/pages/LandingPage";

/* =========================================================
 METADATA
========================================================= */

export const metadata: Metadata = generateSeo({
    title: "Rental Mobil Jakarta & Jabodetabek",

    description:
        "Swaga Rent menyediakan layanan rental mobil Jakarta, Bekasi, Depok, Tangerang, dan Bogor dengan armada lengkap, harga transparan, driver profesional, serta proses booking cepat.",

    path: "/",

    keywords: [
        "Rental Mobil Jakarta",
        "Sewa Mobil Jakarta",
        "Rental Mobil Bekasi",
        "Rental Mobil Depok",
        "Rental Mobil Tangerang",
        "Rental Mobil Bogor",
        "Rental Mobil Jabodetabek",
        "Sewa Mobil Harian",
        "Sewa Mobil Bulanan",
        "Rental Kendaraan Jakarta",
    ],
});

/* =========================================================
 HOME PAGE
========================================================= */

export default function HomePage() {
    return <LandingPage />;
}
