// Files: src/sections/vehicle/organisms/VehicleDetailContent.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiChevronLeft } from "react-icons/fi";

import type { VehicleDetailResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import Excluded from "@/sections/vehicle/molecules/Excluded";
import FAQ from "@/sections/vehicle/molecules/FAQ";
import Terms from "@/sections/vehicle/molecules/Terms";
import { VehicleBookingForm } from "@/sections/vehicle/organisms/VehicleBookingForm";

interface Props {
    vehicle: VehicleDetailResponseDTO;
}

type InfoTab = "FAQ" | "TERMS" | "EXCLUDED";

export default function VehicleDetailContent({ vehicle }: Props) {
    const vehicleData = vehicle.vehicle;

    const galleryImages = Array.from(
        new Set([vehicleData.imageBanner, ...vehicle.galleries.map((item) => item.imageUrl)])
    ).filter(Boolean);

    const [selectedImage, setSelectedImage] = useState(
        galleryImages[0] ?? vehicleData.imageBanner ?? "/assets/images/cars/avanza.png"
    );
    const [activeTab, setActiveTab] = useState<InfoTab>("FAQ");

    const sideImages = galleryImages.slice(1, 3);

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
            {/* Breadcrumb */}
            <Link
                href="/vehicle"
                className="mb-6 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-obsidian"
            >
                <FiChevronLeft className="h-4 w-4" aria-hidden="true" />
                Kembali ke Katalog Armada
            </Link>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                {/* Left: 8 Columns */}
                <div className="space-y-6 lg:col-span-8">
                    <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-obsidian px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-white uppercase">
                                {vehicleData.type}
                            </span>
                            <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                                {vehicleData.status === "AVAILABLE"
                                    ? "Tersedia Hari Ini"
                                    : vehicleData.status}
                            </span>
                        </div>
                        <h1 className="font-display text-2xl font-extrabold tracking-tight text-obsidian sm:text-4xl">
                            {vehicleData.name}
                        </h1>
                        {vehicleData.subtitle && (
                            <p className="mt-1.5 text-sm text-slate-600">{vehicleData.subtitle}</p>
                        )}
                    </div>

                    {/* Interactive Bento Gallery */}
                    <div className="grid grid-cols-12 gap-3">
                        <div className="relative col-span-12 aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-obsidian sm:col-span-8">
                            <Image
                                src={selectedImage || "/assets/images/cars/avanza.png"}
                                alt={vehicleData.name}
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 55vw"
                                className="object-cover"
                            />
                            <span className="absolute top-3 left-3 rounded-md bg-obsidian/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                                Foto Utama
                            </span>
                        </div>

                        {sideImages.length > 0 && (
                            <div className="col-span-12 grid grid-cols-2 gap-3 sm:col-span-4 sm:grid-cols-1">
                                {sideImages.map((imgUrl, idx) => {
                                    const active = imgUrl === selectedImage;
                                    return (
                                        <button
                                            key={imgUrl}
                                            type="button"
                                            onClick={() => setSelectedImage(imgUrl)}
                                            aria-label={`Tampilkan galeri ${idx + 2} dari ${vehicleData.name}`}
                                            aria-pressed={active}
                                            className={`relative aspect-[16/10] overflow-hidden rounded-2xl border-2 bg-slate-200 transition-all sm:aspect-auto sm:h-full ${
                                                active
                                                    ? "border-amberaccent"
                                                    : "border-slate-200 hover:border-slate-400"
                                            }`}
                                        >
                                            <Image
                                                src={imgUrl}
                                                alt={`${vehicleData.name} galeri ${idx + 2}`}
                                                fill
                                                sizes="(max-width: 768px) 50vw, 25vw"
                                                className="object-cover"
                                            />
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* 4 Quick Spec Boxes */}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-xl border border-slate-200 bg-white p-4">
                            <span className="text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                                Kapasitas
                            </span>
                            <p className="mt-1 font-display text-base font-bold text-obsidian">
                                {vehicleData.seats} Kursi
                            </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-white p-4">
                            <span className="text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                                Transmisi
                            </span>
                            <p className="mt-1 font-display text-base font-bold text-obsidian">
                                {vehicleData.transmission}
                            </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-white p-4">
                            <span className="text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                                Bahan Bakar
                            </span>
                            <p className="mt-1 font-display text-base font-bold text-obsidian">
                                {vehicleData.fuel}
                            </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-white p-4">
                            <span className="text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                                Lokasi
                            </span>
                            <p className="mt-1 truncate font-display text-base font-bold text-obsidian">
                                {vehicleData.location}
                            </p>
                        </div>
                    </div>

                    {/* Ringkasan Unit */}
                    {vehicleData.overview && (
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                            <h2 className="font-display text-sm font-bold text-obsidian">
                                Ringkasan Unit
                            </h2>
                            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                                {vehicleData.overview}
                            </p>
                        </div>
                    )}

                    {/* Tabbed Info: FAQ / Syarat & Ketentuan / Tidak Termasuk */}
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                        <div
                            role="tablist"
                            aria-label="Informasi tambahan kendaraan"
                            className="scrollbar-hide flex gap-1 overflow-x-auto border-b border-slate-200 bg-alabaster/60 px-2 pt-2"
                        >
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === "FAQ"}
                                onClick={() => setActiveTab("FAQ")}
                                className={`min-h-[42px] shrink-0 rounded-t-xl border-b-2 px-4 py-2.5 text-xs whitespace-nowrap transition-colors ${
                                    activeTab === "FAQ"
                                        ? "border-obsidian bg-white font-bold text-obsidian"
                                        : "border-transparent font-semibold text-slate-500 hover:text-obsidian"
                                }`}
                            >
                                FAQ
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === "TERMS"}
                                onClick={() => setActiveTab("TERMS")}
                                className={`min-h-[42px] shrink-0 rounded-t-xl border-b-2 px-4 py-2.5 text-xs whitespace-nowrap transition-colors ${
                                    activeTab === "TERMS"
                                        ? "border-obsidian bg-white font-bold text-obsidian"
                                        : "border-transparent font-semibold text-slate-500 hover:text-obsidian"
                                }`}
                            >
                                Syarat &amp; Ketentuan
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === "EXCLUDED"}
                                onClick={() => setActiveTab("EXCLUDED")}
                                className={`min-h-[42px] shrink-0 rounded-t-xl border-b-2 px-4 py-2.5 text-xs whitespace-nowrap transition-colors ${
                                    activeTab === "EXCLUDED"
                                        ? "border-obsidian bg-white font-bold text-obsidian"
                                        : "border-transparent font-semibold text-slate-500 hover:text-obsidian"
                                }`}
                            >
                                Tidak Termasuk
                            </button>
                        </div>

                        <div className="p-5 text-sm leading-relaxed text-slate-600 sm:p-6">
                            {activeTab === "FAQ" && (
                                <FAQ
                                    items={vehicle.faqs.map((item) => ({
                                        question: item.question,
                                        answer: item.answer,
                                    }))}
                                />
                            )}
                            {activeTab === "TERMS" && (
                                <Terms items={vehicle.terms.map((term) => term.content)} />
                            )}
                            {activeTab === "EXCLUDED" && (
                                <Excluded items={vehicle.excluded.map((item) => item.content)} />
                            )}
                        </div>
                    </div>
                </div>

                {/* Right: 4 Columns Sticky Checkout */}
                <aside className="lg:sticky lg:top-24 lg:col-span-4">
                    <VehicleBookingForm
                        vehicleId={vehicleData.id}
                        vehicleSlug={vehicleData.slug}
                        vehicleName={vehicleData.name}
                        pricePerDay={vehicleData.pricePerDay}
                    />
                </aside>
            </div>
        </div>
    );
}
