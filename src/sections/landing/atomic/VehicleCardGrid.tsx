// File: shared/ui/component/vehicle/VehicleCardGrid.tsx

"use client";

import { useRouter } from "next/navigation";

import { SkeletonCard } from "@/shared/component/SkeletonCard";
import VehicleCard from "@/sections/landing/atomic/VehicleCard";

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
    onBookNowAction: (
        name: string,
    ) => void;
    filter?: string;
}

export default function VehicleCardGrid({
                                            vehicles,
                                            isLoading,
                                            onBookNowAction,
                                            filter = "",
                                        }: Props) {
    const router =
        useRouter();

    const filtered =
        vehicles
            .filter((vehicle) =>
                vehicle.name
                    .toLowerCase()
                    .includes(
                        filter.toLowerCase(),
                    ),
            )
            .sort(
                (a, b) =>
                    parseInt(
                        a.price.replace(
                            /\D/g,
                            "",
                        ),
                    ) -
                    parseInt(
                        b.price.replace(
                            /\D/g,
                            "",
                        ),
                    ),
            );

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {isLoading ? (
                Array.from({
                    length: 8,
                }).map((_, index) => (
                    <SkeletonCard
                        key={index}
                    />
                ))
            ) : filtered.length ===
            0 ? (
                <p className="col-span-full text-center text-neutral-500">
                    Tidak ada kendaraan ditemukan.
                </p>
            ) : (
                filtered.map(
                    (vehicle) => (
                        <div
                            key={
                                vehicle.slug
                            }
                            onClick={() =>
                                router.push(
                                    `/vehicle/${vehicle.slug}`,
                                )
                            }
                            className="cursor-pointer"
                        >
                            <VehicleCard
                                vehicle={{
                                    slug:vehicle.slug,
                                    name:vehicle.name,
                                    image:vehicle.imageBanner,
                                    location:vehicle.location,
                                    fuel: vehicle.fuel,
                                    transmission:vehicle.transmission,
                                    seats: vehicle.seats,
                                    price: vehicle.price,
                                }}
                                onBookNow={() =>
                                    onBookNowAction(vehicle.name)
                                }
                            />
                        </div>
                    ),
                )
            )}
        </div>
    );
}