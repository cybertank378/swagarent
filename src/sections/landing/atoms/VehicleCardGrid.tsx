// Files: src/sections/landing/atoms/VehicleCardGrid.tsx

import VehicleCard, { type VehicleCardProps } from "@/sections/landing/atoms/VehicleCard";
import { SkeletonCard } from "@/shared-ui/components/SkeletonCard";

interface VehicleCardGridProps {
    vehicles: ReadonlyArray<VehicleCardProps>;
    isLoading: boolean;
    filter?: string;
    onBookNowAction?: (name: string) => void;
}

const SKELETON_KEYS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"] as const;

export default function VehicleCardGrid({
    vehicles,
    isLoading,
    onBookNowAction,
}: VehicleCardGridProps) {
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {SKELETON_KEYS.map((key) => (
                    <SkeletonCard key={key} />
                ))}
            </div>
        );
    }

    if (vehicles.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                <p className="text-base font-semibold text-obsidian">
                    Armada belum ditemukan untuk pencarian tersebut
                </p>
                <p className="mt-1 text-sm text-slate-600">
                    Coba kata kunci atau kategori lain untuk melihat unit yang tersedia.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle) => (
                <VehicleCard
                    key={vehicle.slug}
                    slug={vehicle.slug}
                    name={vehicle.name}
                    imageBanner={vehicle.imageBanner}
                    location={vehicle.location}
                    fuel={vehicle.fuel}
                    transmission={vehicle.transmission}
                    seats={vehicle.seats}
                    price={vehicle.price}
                    status={vehicle.status}
                    isFeatured={vehicle.isFeatured}
                    onBookNowAction={onBookNowAction}
                />
            ))}
        </div>
    );
}
