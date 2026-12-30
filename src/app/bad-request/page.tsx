// Files: src/app/bad-request/page.tsx

import type { Metadata } from "next";
import { FiSlash } from "react-icons/fi";

import { ErrorStateCard } from "@/sections/error/molecules/ErrorStateCard";

export const metadata: Metadata = {
    title: "400 - Permintaan Tidak Valid | Swaga Rent",
};

export default function BadRequestPage() {
    return (
        <ErrorStateCard
            code="HTTP 400"
            tone="amber"
            icon={<FiSlash className="h-5 w-5 text-amber-700" aria-hidden="true" />}
            title="Permintaan Tidak Valid"
            description="Data yang dikirim dari browser atau format parameter URL tidak sesuai dengan yang dibutuhkan server."
            hint="Periksa kembali data input Anda, atau coba bersihkan cache browser lalu ulangi langkah sebelumnya."
            primaryAction={{ label: "Kembali ke Beranda", href: "/" }}
            secondaryAction={{ label: "Butuh Bantuan?", href: "/contact" }}
        />
    );
}
