// File: shared/ui/component/VehicleSearchBar.tsx

"use client";

import { useEffect, useState } from "react";

import { FiSearch } from "react-icons/fi";
import { ga } from "@/libs/analytics/ga";
import { gtm } from "@/libs/analytics/gtm";

interface VehicleSearchBarProps {
    filter: string;

    setFilterAction: (val: string) => void;
}

export default function VehicleSearchBar({ filter, setFilterAction }: VehicleSearchBarProps) {
    const [debouncedFilter, setDebouncedFilter] = useState("");

    /* =====================================================
     DEBOUNCE
    ===================================================== */

    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedFilter(filter);
        }, 800);

        return () => clearTimeout(timeout);
    }, [filter]);

    /* =====================================================
     ANALYTICS
    ===================================================== */

    useEffect(() => {
        const keyword = debouncedFilter.trim();

        if (!keyword) {
            return;
        }

        gtm.event("vehicle_search", {
            keyword,
        });
        ga.event("vehicle_search", {
            keyword,
        });
    }, [debouncedFilter]);

    /* =====================================================
     RENDER
    ===================================================== */

    return (
        <div className="mb-6 w-full md:mb-0 md:w-auto">
            <div className="relative w-full md:w-80">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                    <FiSearch className="h-5 w-5" />
                </span>

                <input
                    type="text"
                    placeholder="Cari kendaraan..."
                    value={filter}
                    onChange={(e) => setFilterAction(e.target.value)}
                    className="h-12 w-full rounded-lg border border-neutral-300 bg-white pl-10 pr-4 text-base text-neutral-800 shadow-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
            </div>
        </div>
    );
}
