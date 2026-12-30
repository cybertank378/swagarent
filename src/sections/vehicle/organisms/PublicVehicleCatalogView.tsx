// Files: src/sections/vehicle/organisms/PublicVehicleCatalogView.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import type { VehicleResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import { useVehicleApi } from "@/modules/vehicle/presentation/hooks/useVehicleApi";
import VehicleCardGrid from "@/sections/landing/atoms/VehicleCardGrid";
import { shimmerStyle } from "@/shared-ui/components/SkeletonCard";

const CATEGORY_TABS = [
    { key: "ALL", label: "Semua Unit" },
    { key: "MPV", label: "MPV Keluarga" },
    { key: "SUV", label: "SUV Tangguh" },
    { key: "CITY", label: "City Car" },
] as const;

type CategoryFilter = (typeof CATEGORY_TABS)[number]["key"];

function classifyVehicle(name: string, seats: number): CategoryFilter {
    const lower = name.toLowerCase();
    if (
        lower.includes("fortuner") ||
        lower.includes("pajero") ||
        lower.includes("rush") ||
        lower.includes("terios") ||
        lower.includes("xl7") ||
        lower.includes("hr-v")
    ) {
        return "SUV";
    }
    if (seats <= 5 || lower.includes("brio") || lower.includes("agya") || lower.includes("ayla")) {
        return "CITY";
    }
    return "MPV";
}

export function PublicVehicleCatalogView() {
    const api = useVehicleApi();
    const findAllRef = useRef(api.findAll);
    findAllRef.current = api.findAll;

    const [vehicles, setVehicles] = useState<ReadonlyArray<VehicleResponseDTO>>([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [category, setCategory] = useState<CategoryFilter>("ALL");

    useEffect(() => {
        let mounted = true;
        const load = async () => {
            setLoading(true);
            setErrorMessage(null);
            try {
                const data = await findAllRef.current();
                if (mounted) {
                    setVehicles(data ?? []);
                }
            } catch (err: unknown) {
                if (mounted) {
                    setErrorMessage(
                        err instanceof Error ? err.message : "Gagal memuat katalog armada"
                    );
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };
        void load();
        return () => {
            mounted = false;
        };
    }, []);

    const filteredVehicles = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return vehicles
            .filter((item) => {
                const itemCat = classifyVehicle(item.name, item.seats);
                if (category !== "ALL" && itemCat !== category) return false;
                if (!query) return true;
                return (
                    item.name.toLowerCase().includes(query) ||
                    item.location.toLowerCase().includes(query) ||
                    item.transmission.toLowerCase().includes(query)
                );
            })
            .sort((a, b) => a.pricePerDay - b.pricePerDay);
    }, [vehicles, searchQuery, category]);

    const mappedCards = filteredVehicles.map((vehicle) => ({
        slug: vehicle.slug,
        name: vehicle.name,
        imageBanner: vehicle.imageBanner,
        location: vehicle.location,
        fuel: vehicle.fuel,
        transmission: vehicle.transmission,
        seats: vehicle.seats,
        category: classifyVehicle(vehicle.name, vehicle.seats),
        status: vehicle.status,
        isFeatured: vehicle.isFeatured,
        price: new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
        }).format(vehicle.pricePerDay),
    }));

    return (
        <div className="bg-alabaster pb-14">
            <style>{shimmerStyle}</style>

            {/* Sticky Filter Bar matching prototype */}
            <div className="sticky top-16 z-30 border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-4 py-3 sm:flex-row sm:items-center sm:px-6 lg:px-8">
                    <div
                        className="scrollbar-hide flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0"
                        role="tablist"
                        aria-label="Filter kategori armada"
                    >
                        {CATEGORY_TABS.map((tab) => {
                            const active = category === tab.key;
                            const countSuffix =
                                tab.key === "ALL" && !loading ? ` (${vehicles.length})` : "";
                            return (
                                <button
                                    key={tab.key}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setCategory(tab.key)}
                                    className={`min-h-[38px] shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all ${
                                        active
                                            ? "bg-obsidian text-white"
                                            : "border border-slate-200 bg-alabaster text-slate-600 hover:border-obsidian"
                                    }`}
                                >
                                    {tab.label}
                                    {countSuffix}
                                </button>
                            );
                        })}
                    </div>

                    <div className="w-full shrink-0 sm:w-60">
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari model mobil..."
                            aria-label="Cari model mobil"
                            className="min-h-[40px] w-full rounded-lg border border-slate-200 bg-alabaster px-3.5 py-2 text-xs font-medium text-obsidian focus:border-obsidian focus:outline-none"
                        />
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="mb-6">
                    <h1 className="font-display text-2xl font-extrabold text-obsidian sm:text-3xl">
                        Katalog Armada Swagarent
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Harga transparan per 24 jam. Pilih unit untuk melihat detail galeri, syarat,
                        dan reservasi instan.
                    </p>
                </div>

                {errorMessage && (
                    <div
                        role="alert"
                        className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800"
                    >
                        {errorMessage}. Silakan muat ulang halaman atau coba beberapa saat lagi.
                    </div>
                )}

                <VehicleCardGrid vehicles={mappedCards} isLoading={loading} />
            </div>
        </div>
    );
}
