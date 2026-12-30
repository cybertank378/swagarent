// Files: src/sections/landing/molecules/DestinationSections.tsx

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import {
    DEFAULT_DESTINATIONS,
    type DestinationResponseDTO,
} from "@/modules/destination/domain/dto/DestinationDTO";

interface DestinationSectionProps {
    packages?: ReadonlyArray<DestinationResponseDTO>;
}

export default function DestinationSection({
    packages = DEFAULT_DESTINATIONS,
}: DestinationSectionProps) {
    const preview = packages.slice(0, 3);

    return (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <span className="text-xs font-bold tracking-wider text-amberaccent uppercase">
                        Panduan Rute
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-extrabold text-obsidian sm:text-3xl">
                        Paket Destinasi Wisata
                    </h2>
                </div>

                <Link
                    href="/destination"
                    className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-obsidian transition-colors hover:text-amberaccent"
                >
                    Lihat semua destinasi
                    <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {preview.map((pkg) => (
                    <article
                        key={pkg.id}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-obsidian"
                    >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
                            <Image
                                src={pkg.image}
                                alt={pkg.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute top-3 left-3 rounded-md bg-obsidian/85 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
                                {pkg.highlights.length} Lokasi
                            </span>
                        </div>

                        <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                            <div>
                                <h3 className="font-display text-lg font-bold text-obsidian transition-colors group-hover:text-amberaccent">
                                    {pkg.title}
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                                    {pkg.highlights.join(" • ")}
                                </p>
                            </div>
                            <Link
                                href="/destination"
                                className="inline-flex items-center gap-1 text-xs font-bold text-obsidian transition-colors hover:text-amberaccent"
                            >
                                Lihat detail rute
                                <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
