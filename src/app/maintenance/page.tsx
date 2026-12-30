// Files: src/app/maintenance/page.tsx

import type { Metadata } from "next";
import { FiTool } from "react-icons/fi";

import { ErrorStateCard } from "@/sections/error/molecules/ErrorStateCard";

export const metadata: Metadata = {
    title: "503 - Layanan Dalam Perbaikan | Swaga Rent",
};

export default function MaintenancePage() {
    return (
        <ErrorStateCard
            code="HTTP 503"
            tone="amber"
            icon={<FiTool className="h-5 w-5 text-amber-700" aria-hidden="true" />}
            title="Layanan Sedang Dalam Perbaikan"
            description="Saat ini kami sedang melakukan pemeliharaan dan pembaruan sistem untuk meningkatkan keandalan layanan Swaga Rent."
            hint="Estimasi kembali normal: beberapa saat lagi. Untuk kebutuhan mendesak, silakan hubungi tim kami melalui halaman kontak."
            primaryAction={{ label: "Hubungi Tim Kami", href: "/contact" }}
            secondaryAction={{ label: "Coba Muat Ulang", href: "/" }}
        />
    );
}
