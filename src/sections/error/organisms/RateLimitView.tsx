// Files: src/sections/error/organisms/RateLimitView.tsx
"use client";

import { useEffect, useState } from "react";
import { FiClock, FiRefreshCw } from "react-icons/fi";

import { ErrorStateCard } from "@/sections/error/molecules/ErrorStateCard";

interface RateLimitViewProps {
    initialSeconds?: number;
}

export function RateLimitView({ initialSeconds = 60 }: RateLimitViewProps) {
    const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

    useEffect(() => {
        if (secondsLeft <= 0) return;
        const timer = window.setInterval(() => {
            setSecondsLeft((prev) => Math.max(0, prev - 1));
        }, 1000);
        return () => window.clearInterval(timer);
    }, [secondsLeft]);

    const canRetry = secondsLeft === 0;

    return (
        <ErrorStateCard
            code="HTTP 429"
            tone="amber"
            icon={<FiClock className="h-5 w-5" aria-hidden="true" />}
            title="Terlalu Banyak Permintaan"
            description="Sistem mendeteksi terlalu banyak percobaan dalam waktu singkat. Demi keamanan akun Anda, silakan tunggu sebentar sebelum mencoba kembali."
            extra={
                <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                    {canRetry ? (
                        <span className="font-semibold">
                            Waktu tunggu selesai. Anda dapat mencoba kembali sekarang.
                        </span>
                    ) : (
                        <span>
                            Coba kembali dalam{" "}
                            <strong className="font-bold tabular-nums">{secondsLeft} detik</strong>.
                        </span>
                    )}
                </div>
            }
            primaryButton={
                <button
                    type="button"
                    disabled={!canRetry}
                    onClick={() => window.location.reload()}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-amber-700 disabled:bg-slate-300 disabled:text-slate-600"
                >
                    <FiRefreshCw className="h-4 w-4" aria-hidden="true" />
                    Coba Lagi
                </button>
            }
            secondaryAction={{ label: "Kembali ke Beranda", href: "/" }}
        />
    );
}
