//File: src/sections/landing/atomic/VehicleCardGrid.tsx
"use client";

import Link from "next/link";
import { ga } from "@/libs/analytics/ga";
import { gtm } from "@/libs/analytics/gtm";
import VehicleCard from "@/sections/landing/atomic/VehicleCard";
import { SkeletonCard } from "@/shared/component/SkeletonCard";

interface Vehicle {
    slug: string;
    name: string;
    imageBanner: string;
    location: string;
    fuel: string;
    transmission: string;
    seats: number;
    price: string;
}

interface Props {
    vehicles: Vehicle[];
    isLoading: boolean;
    onBookNowAction: (name: string) => void;
    filter?: string;
}

const SKELETON_KEYS = [
    "skeleton-1",
    "skeleton-2",
    "skeleton-3",
    "skeleton-4",
    "skeleton-5",
    "skeleton-6",
    "skeleton-7",
    "skeleton-8",
];

export default function VehicleCardGrid({
    vehicles,
    isLoading,
    onBookNowAction,
    filter = "",
}: Props) {
    const filtered = vehicles
        .filter((vehicle) => vehicle.name.toLowerCase().includes(filter.toLowerCase()))
        .sort(
            (a, b) =>
                parseInt(a.price.replace(/\D/g, ""), 10) - parseInt(b.price.replace(/\D/g, ""), 10)
        );

    const handleAnalytic = (vehicle: Vehicle) => {
        gtm.event("vehicle_detail_click", {
            vehicle_slug: vehicle.slug,
            vehicle_name: vehicle.name,
        });

        ga.event("vehicle_detail_click", {
            vehicle_slug: vehicle.slug,
            vehicle_name: vehicle.name,
        });
    };

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {isLoading ? (
                SKELETON_KEYS.map((key) => <SkeletonCard key={key} />)
            ) : filtered.length === 0 ? (
                <p className="col-span-full text-center text-neutral-500">
                    Tidak ada kendaraan ditemukan.
                </p>
            ) : (
                filtered.map((vehicle) => (
                    <Link
                        key={vehicle.slug}
                        href={`/vehicle/${vehicle.slug}`}
                        className="block"
                        onClick={() => handleAnalytic(vehicle)}
                    >
                        <VehicleCard
                            vehicle={{
                                slug: vehicle.slug,
                                name: vehicle.name,
                                image: vehicle.imageBanner,
                                location: vehicle.location,
                                fuel: vehicle.fuel,
                                transmission: vehicle.transmission,
                                seats: vehicle.seats,
                                price: vehicle.price,
                            }}
                            onBookNow={() => onBookNowAction(vehicle.name)}
                        />
                    </Link>
                ))
            )}
        </div>
    );
}
