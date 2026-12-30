// Files: src/sections/destination/organisms/DestinationBanner.tsx
"use client";

import Image from "next/image";

export default function DestinationBanner() {
    return (
        <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200 bg-obsidian sm:aspect-[16/6.5]">
                <Image
                    src="/assets/images/headers/paket-wisata.webp"
                    alt="Paket wisata bersama armada Swaga Rent"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 1280px"
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-slate-950/15" />

                <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-10">
                    <h1 className="max-w-2xl text-2xl font-bold text-white sm:text-4xl">
                        Destinasi & Paket Perjalanan Wisata
                    </h1>
                    <p className="mt-2 max-w-xl text-sm text-slate-200 sm:text-base">
                        Pilihan rute liburan keluarga dan rombongan yang dapat disesuaikan dengan
                        armada pilihan Anda.
                    </p>
                </div>
            </div>
        </section>
    );
}
