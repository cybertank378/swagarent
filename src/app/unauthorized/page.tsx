// Files: src/app/unauthorized/page.tsx

import type { Metadata } from "next";
import { FiLock } from "react-icons/fi";

import { ErrorStateCard } from "@/sections/error/molecules/ErrorStateCard";

export const metadata: Metadata = {
    title: "401 - Sesi Berakhir | Swaga Rent",
};

export default function UnauthorizedPage() {
    return (
        <ErrorStateCard
            code="HTTP 401"
            tone="amber"
            icon={<FiLock className="h-5 w-5 text-amber-700" aria-hidden="true" />}
            title="Belum Terautentikasi"
            description="Sesi masuk Anda telah berakhir atau Anda belum masuk ke akun. Silakan masuk kembali untuk melanjutkan aktivitas Anda."
            primaryAction={{ label: "Login Kembali", href: "/login" }}
            secondaryAction={{ label: "Ke Beranda", href: "/" }}
        />
    );
}
