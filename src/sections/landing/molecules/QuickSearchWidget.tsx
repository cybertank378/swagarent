// Files: src/sections/landing/molecules/QuickSearchWidget.tsx
"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { FiArrowRight, FiMapPin } from "react-icons/fi";

const LOCATIONS = [
    "Jakarta, Indonesia",
    "Tangerang Kota",
    "Bandara Soetta (CGK)",
    "Jakarta Selatan",
    "BSD / Serpong",
] as const;

export default function QuickSearchWidget() {
    const router = useRouter();
    const [serviceType, setServiceType] = useState<"SELF_DRIVE" | "WITH_DRIVER">("SELF_DRIVE");
    const [location, setLocation] = useState<string>(LOCATIONS[0]);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const params = new URLSearchParams();
        if (location) params.set("location", location);
        if (serviceType) params.set("service", serviceType);
        if (startDate) params.set("start", startDate);
        if (endDate) params.set("end", endDate);
        router.push(`/vehicle?${params.toString()}`);
    };

    return (
        <div className="relative z-30 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
            <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md sm:p-6"
            >
                <div className="mb-4 flex flex-wrap items-center gap-2 border-b border-slate-100 pb-3">
                    <button
                        type="button"
                        onClick={() => setServiceType("SELF_DRIVE")}
                        className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                            serviceType === "SELF_DRIVE"
                                ? "bg-obsidian text-white"
                                : "text-slate-600 hover:bg-slate-100"
                        }`}
                    >
                        Lepas Kunci
                    </button>
                    <button
                        type="button"
                        onClick={() => setServiceType("WITH_DRIVER")}
                        className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                            serviceType === "WITH_DRIVER"
                                ? "bg-obsidian text-white"
                                : "text-slate-600 hover:bg-slate-100"
                        }`}
                    >
                        Dengan Supir
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
                    <div>
                        <label
                            htmlFor="qs-location"
                            className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase"
                        >
                            Lokasi Jemput
                        </label>
                        <div className="flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-alabaster px-3 transition-colors focus-within:border-obsidian">
                            <FiMapPin
                                className="h-4 w-4 shrink-0 text-slate-500"
                                aria-hidden="true"
                            />
                            <select
                                id="qs-location"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="w-full bg-transparent py-2 text-sm font-medium text-obsidian focus:outline-none"
                            >
                                {LOCATIONS.map((loc) => (
                                    <option key={loc} value={loc}>
                                        {loc}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="qs-start"
                            className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase"
                        >
                            Tanggal Mulai
                        </label>
                        <div className="flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-alabaster px-3 transition-colors focus-within:border-obsidian">
                            <input
                                id="qs-start"
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="w-full bg-transparent py-2 text-sm font-medium text-obsidian focus:outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="qs-end"
                            className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase"
                        >
                            Tanggal Selesai
                        </label>
                        <div className="flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-alabaster px-3 transition-colors focus-within:border-obsidian">
                            <input
                                id="qs-end"
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="w-full bg-transparent py-2 text-sm font-medium text-obsidian focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex items-end">
                        <button
                            type="submit"
                            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-amberaccent font-display text-sm font-bold text-white shadow-sm transition-colors hover:bg-amberhover"
                        >
                            Cari Armada
                            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
