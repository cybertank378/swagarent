// Files: src/sections/error/organisms/NotFoundView.tsx
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { FiCompass, FiSearch } from "react-icons/fi";

import { ErrorStateCard } from "@/sections/error/molecules/ErrorStateCard";

export function NotFoundView() {
    const router = useRouter();
    const [search, setSearch] = useState("");

    const handleSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmed = search.trim();
        if (trimmed) {
            router.push(`/vehicle?search=${encodeURIComponent(trimmed)}`);
        } else {
            router.push("/vehicle");
        }
    };

    return (
        <ErrorStateCard
            code="HTTP 404"
            tone="amber"
            icon={<FiCompass className="h-5 w-5" aria-hidden="true" />}
            title="Halaman Tidak Ditemukan"
            description="Maaf, halaman yang Anda tuju tidak tersedia, mungkin sudah dipindahkan, atau alamat URL yang diketik kurang tepat."
            extra={
                <form onSubmit={handleSearch} className="flex flex-col gap-2 sm:flex-row">
                    <div className="relative flex-1">
                        <FiSearch
                            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                            aria-hidden="true"
                        />
                        <input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari armada (mis. Innova, Avanza)..."
                            aria-label="Cari armada"
                            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-alabaster pr-4 pl-10 text-sm text-obsidian outline-none focus:border-amber-600 focus:bg-white focus:ring-2 focus:ring-amber-200"
                        />
                    </div>
                    <button
                        type="submit"
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-obsidian px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                    >
                        Cari
                    </button>
                </form>
            }
            primaryAction={{ label: "Kembali ke Beranda", href: "/" }}
            secondaryAction={{ label: "Lihat Katalog Armada", href: "/vehicle" }}
            illustration={
                <div className="relative aspect-square w-full max-w-[240px]">
                    <Image
                        src="/assets/images/img-error-404.png"
                        alt="Ilustrasi halaman tidak ditemukan"
                        fill
                        sizes="240px"
                        className="object-contain"
                    />
                </div>
            }
        />
    );
}
