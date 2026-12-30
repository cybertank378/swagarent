// Files: src/sections/landing/atoms/VehicleCard.tsx

import Image from "next/image";
import Link from "next/link";

export interface VehicleCardProps {
    slug: string;
    name: string;
    imageBanner: string;
    location: string;
    fuel: string;
    transmission: string;
    seats: number;
    price: string;
    category?: string;
    status?: string;
    isFeatured?: boolean;
    onBookNowAction?: (name: string) => void;
}

export default function VehicleCard({
    slug,
    name,
    imageBanner,
    fuel,
    transmission,
    seats,
    price,
    category,
    isFeatured,
}: VehicleCardProps) {
    const badgeLabel = isFeatured ? "UNGGULAN" : (category ?? "MPV");

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-obsidian">
            <Link
                href={`/vehicle/${slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian"
            >
                <Image
                    src={imageBanner || "/assets/images/cars/avanza.png"}
                    alt={name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-md bg-obsidian/85 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
                    {badgeLabel}
                </span>
            </Link>

            <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div>
                    <h3 className="font-display text-lg font-bold text-obsidian transition-colors group-hover:text-amberaccent">
                        <Link href={`/vehicle/${slug}`}>{name}</Link>
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
                        <span>{seats} Kursi</span>
                        <span>•</span>
                        <span>{transmission}</span>
                        <span>•</span>
                        <span>{fuel}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                    <div>
                        <span className="font-display text-lg font-extrabold text-obsidian">
                            {price}
                        </span>
                        <span className="text-[11px] text-slate-500"> / hari</span>
                    </div>
                    <Link
                        href={`/vehicle/${slug}`}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-obsidian px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-amberaccent"
                    >
                        Detail
                    </Link>
                </div>
            </div>
        </article>
    );
}
