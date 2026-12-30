// Files: src/sections/error/organisms/ServerErrorView.tsx
"use client";

import { FiAlertTriangle, FiRefreshCw } from "react-icons/fi";

import { ErrorStateCard } from "@/sections/error/molecules/ErrorStateCard";

interface ServerErrorViewProps {
    error?: Error & { digest?: string };
    reset?: () => void;
}

export function ServerErrorView({ error, reset }: ServerErrorViewProps) {
    const handleRetry = () => {
        if (reset) {
            reset();
        } else {
            window.location.reload();
        }
    };

    return (
        <ErrorStateCard
            code="HTTP 500"
            tone="danger"
            icon={<FiAlertTriangle className="h-5 w-5 text-red-600" aria-hidden="true" />}
            title="Terjadi Gangguan pada Server"
            description="Maaf, sistem mengalami kendala tak terduga saat memproses permintaan Anda. Masalah ini berasal dari sisi sistem kami, bukan dari tindakan Anda."
            hint={
                error?.digest
                    ? `Kode referensi bantuan: ${error.digest}. Sertakan kode ini jika menghubungi tim dukungan kami.`
                    : "Silakan muat ulang halaman beberapa saat lagi atau hubungi tim bantuan kami jika kendala berlanjut."
            }
            primaryButton={
                <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-amber-700"
                >
                    <FiRefreshCw className="h-4 w-4" aria-hidden="true" />
                    Coba Lagi
                </button>
            }
            secondaryAction={{ label: "Hubungi Bantuan", href: "/contact" }}
        />
    );
}
