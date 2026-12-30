// Files: src/sections/destination/organisms/DestinationList.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import { sanitizePlainText, sanitizeSafeUrl } from "@/core/utils/sanitizeHtml";
import {
    DEFAULT_DESTINATIONS,
    type DestinationResponseDTO,
} from "@/modules/destination/domain/dto/DestinationDTO";

interface DestinationListProps {
    packages?: ReadonlyArray<DestinationResponseDTO>;
}

export default function DestinationList({ packages = DEFAULT_DESTINATIONS }: DestinationListProps) {
    const items = packages.length > 0 ? packages : DEFAULT_DESTINATIONS;
    const featured = items[0];
    const stacked = items.slice(1, 3);
    const rest = items.slice(3);

    return (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
            <div className="mb-8 max-w-2xl sm:mb-10">
                <span className="text-xs font-bold tracking-wider text-amberaccent uppercase">
                    Editorial Panduan Rute
                </span>
                <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-obsidian sm:text-4xl">
                    Inspirasi destinasi wisata terbaik
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Rekomendasi rute darat pilihan lengkap dengan daftar kunjungan dan armada paling
                    ideal dari Jakarta &amp; Jabodetabek.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Featured Large Card (lg:col-span-7) */}
                {featured && (
                    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-7">
                        <div className="relative aspect-video overflow-hidden bg-obsidian">
                            <Image
                                src={
                                    sanitizeSafeUrl(featured.image) ||
                                    "/assets/images/headers/paket-wisata.webp"
                                }
                                alt={sanitizePlainText(featured.title)}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 58vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:p-8">
                            <div>
                                <div className="mb-2 flex items-center gap-3 text-xs font-semibold text-slate-500">
                                    <span className="text-amberaccent">Paket Unggulan</span>
                                    <span>•</span>
                                    <span>{featured.highlights.length} Destinasi</span>
                                </div>
                                <h2 className="font-display text-xl font-extrabold text-obsidian transition-colors group-hover:text-amberaccent sm:text-2xl">
                                    {sanitizePlainText(featured.title)}
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                    {featured.highlights.map(sanitizePlainText).join(" • ")}
                                </p>
                            </div>
                            <Link
                                href="/vehicle"
                                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-obsidian transition-colors hover:text-amberaccent"
                            >
                                Pilih armada untuk rute ini
                                <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                        </div>
                    </article>
                )}

                {/* Stacked Secondary Cards (lg:col-span-5) */}
                {stacked.length > 0 && (
                    <div className="flex flex-col gap-6 lg:col-span-5">
                        {stacked.map((pkg) => {
                            const safeTitle = sanitizePlainText(pkg.title);
                            const safeImage =
                                sanitizeSafeUrl(pkg.image) ||
                                "/assets/images/headers/paket-wisata.webp";
                            return (
                                <article
                                    key={pkg.id}
                                    className="group flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
                                >
                                    <div className="relative aspect-video overflow-hidden bg-slate-800">
                                        <Image
                                            src={safeImage}
                                            alt={safeTitle}
                                            fill
                                            sizes="(max-width: 1024px) 100vw, 40vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="p-5">
                                        <span className="text-[11px] font-bold tracking-wider text-amberaccent uppercase">
                                            Paket Wisata • {pkg.highlights.length} Lokasi
                                        </span>
                                        <h3 className="mt-1 font-display text-lg font-bold text-obsidian">
                                            {safeTitle}
                                        </h3>
                                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                            {pkg.highlights.map(sanitizePlainText).join(" • ")}
                                        </p>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>

            {rest.length > 0 && (
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((pkg) => {
                        const safeTitle = sanitizePlainText(pkg.title);
                        const safeImage =
                            sanitizeSafeUrl(pkg.image) ||
                            "/assets/images/headers/paket-wisata.webp";
                        return (
                            <article
                                key={pkg.id}
                                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
                            >
                                <div className="relative aspect-video overflow-hidden bg-slate-800">
                                    <Image
                                        src={safeImage}
                                        alt={safeTitle}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-5">
                                    <h3 className="font-display text-lg font-bold text-obsidian">
                                        {safeTitle}
                                    </h3>
                                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                        {pkg.highlights.map(sanitizePlainText).join(" • ")}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
}
