// Files: src/app/forbidden/page.tsx

import type { Metadata } from "next";
import { FiShieldOff } from "react-icons/fi";

import { ErrorStateCard } from "@/sections/error/molecules/ErrorStateCard";

export const metadata: Metadata = {
    title: "403 - Akses Ditolak | Swaga Rent",
};

export default function ForbiddenPage() {
    return (
        <ErrorStateCard
            code="HTTP 403"
            tone="danger"
            icon={<FiShieldOff className="h-5 w-5 text-red-600" aria-hidden="true" />}
            title="Akses Ditolak"
            description="Akun Anda sudah berhasil masuk, namun tidak memiliki izin untuk membuka halaman atau menjalankan fitur ini."
            hint="Jika Anda merasa seharusnya memiliki akses, silakan hubungi administrator Swaga Rent."
            primaryAction={{ label: "Kembali ke Dashboard", href: "/dashboard" }}
            secondaryAction={{ label: "Ke Beranda", href: "/" }}
        />
    );
}
