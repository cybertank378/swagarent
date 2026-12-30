// Files: src/sections/error/organisms/OfflineBanner.tsx
"use client";

import { useEffect, useState } from "react";
import { FiRefreshCw, FiWifiOff } from "react-icons/fi";

export function OfflineBanner() {
    const [isOffline, setIsOffline] = useState(false);

    useEffect(() => {
        const updateStatus = () => {
            setIsOffline(!window.navigator.onLine);
        };

        updateStatus();
        window.addEventListener("online", updateStatus);
        window.addEventListener("offline", updateStatus);

        return () => {
            window.removeEventListener("online", updateStatus);
            window.removeEventListener("offline", updateStatus);
        };
    }, []);

    if (!isOffline) {
        return null;
    }

    return (
        <div
            role="alert"
            aria-live="assertive"
            className="fixed inset-x-0 bottom-0 z-[100] border-t border-amber-500 bg-obsidian px-4 py-3 text-white shadow-2xl"
        >
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-600 text-white">
                        <FiWifiOff className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                        <p className="text-sm font-semibold">Tidak Ada Koneksi Internet</p>
                        <p className="text-xs text-slate-300">
                            Koneksi Anda sedang terputus. Beberapa fitur mungkin tidak dapat diakses
                            hingga jaringan kembali normal.
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => {
                        if (window.navigator.onLine) {
                            setIsOffline(false);
                            window.location.reload();
                        }
                    }}
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-amber-700"
                >
                    <FiRefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    Coba Sambungkan Ulang
                </button>
            </div>
        </div>
    );
}
