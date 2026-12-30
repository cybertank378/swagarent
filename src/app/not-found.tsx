// Files: src/app/not-found.tsx

import type { Metadata } from "next";

import NotFoundSection from "@/sections/error/pages/NotFoundSection";

export const metadata: Metadata = {
    title: "404 - Halaman Tidak Ditemukan | Swaga Rent",
};

export default function NotFoundPage() {
    return <NotFoundSection />;
}
