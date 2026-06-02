// File: shared/ui/component/VehicleSearchBar.tsx
"use client";

import { FiSearch } from "react-icons/fi";

interface VehicleSearchBarProps {
    filter: string;
    setFilterAction: (val: string) => void;
}

export default function VehicleSearchBar({ filter, setFilterAction }: VehicleSearchBarProps) {
    return (
        <div className="mb-6 md:mb-0 w-full md:w-auto">
            <div className="relative w-full md:w-80">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
                    <FiSearch className="w-5 h-5" />
                </span>
                <input
                    type="text"
                    placeholder="Cari kendaraan..."
                    value={filter}
                    onChange={(e) => setFilterAction(e.target.value)}
                    className="w-full h-12 pl-10 pr-4 text-base border border-neutral-300
                        rounded-lg shadow-sm text-neutral-800 placeholder:text-neutral-400
                        bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
            </div>
        </div>
    );
}
