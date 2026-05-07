// File: src/shared/ui/component/vehicle/VehicleCard.tsx

"use client";

import Image from "next/image";

import {
    MouseEvent,
} from "react";

import {
    FaCogs,
    FaGasPump,
    FaMapMarkerAlt,
    FaPhone,
    FaSuitcase,
    FaUsers,
} from "react-icons/fa";
import Button from "@/shared/component/Button";

/* =========================================================
 TYPES
========================================================= */

interface Vehicle {
    slug?: string;

    name: string;

    image: string;

    location: string;

    fuel: string;

    transmission: string;

    seats: number;

    price: string;
}

interface Props {
    vehicle: Vehicle;

    onBookNow?: () => void;
}

/* =========================================================
 COMPONENT
========================================================= */

export default function VehicleCard({
                                        vehicle,
                                        onBookNow,
                                    }: Props) {
    const handleButtonClick = (
        e: MouseEvent<HTMLButtonElement>,
    ) => {
        e.stopPropagation();

        onBookNow?.();
    };

    const bagasi =
        Math.max(
            vehicle.seats - 5,
            0,
        );

    const passenger =
        Math.max(
            vehicle.seats - 2,
            0,
        );

    return (
        <div className="pointer-events-auto overflow-hidden rounded-lg bg-white shadow-md transition-shadow hover:shadow-lg">
            {/* =====================================
             HERO IMAGE
            ===================================== */}

            <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                    src="/assets/images/background/cars-bg.png"
                    alt="Background"
                    fill
                    className="z-0 object-cover"
                    priority
                />

                <div className="absolute inset-0 z-10 flex items-end justify-center">
                    <div className="relative h-[220px] w-[240px] md:w-[300px]">
                        <Image
                            src={
                                vehicle.image
                            }
                            alt={
                                vehicle.name
                            }
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, 33vw"
                            priority
                        />
                    </div>
                </div>
            </div>

            {/* =====================================
             CONTENT
            ===================================== */}

            <div className="p-4">
                <h3 className="mb-1 text-base font-semibold text-neutral-900">
                    {
                        vehicle.name
                    }
                </h3>

                <p className="mb-3 flex items-center text-xs text-neutral-500">
                    <FaMapMarkerAlt className="mr-1" />

                    {
                        vehicle.location
                    }
                </p>

                <div className="mb-4 grid grid-cols-2 gap-x-4 gap-y-2 border-y border-neutral-200 py-3 text-xs text-neutral-700">
                    <div className="flex items-center gap-1">
                        <FaCogs className="text-sm" />

                        <span className="whitespace-nowrap">
                            {
                                vehicle.transmission
                            }
                        </span>
                    </div>

                    <div className="flex items-center gap-1">
                        <FaGasPump className="text-sm" />

                        <span className="whitespace-nowrap">
                            {
                                vehicle.fuel
                            }
                        </span>
                    </div>

                    <div className="flex items-center gap-1">
                        <FaUsers className="text-sm" />

                        <span>
                            <strong>
                                {
                                    passenger
                                }
                            </strong>{" "}
                            seats
                        </span>
                    </div>

                    <div className="flex items-center gap-1">
                        <FaSuitcase className="text-sm" />

                        <span>
                            <strong>
                                {
                                    bagasi
                                }
                            </strong>{" "}
                            bagasi
                        </span>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div className="text-xs text-neutral-500">
                        From{" "}

                        <span className="block text-[18px] font-bold leading-none text-neutral-800">
                            {
                                vehicle.price
                            }
                        </span>
                    </div>

                    <Button
                        size="sm"
                        color="primary"
                        variant="filled"
                        leftIcon={
                            FaPhone
                        }
                        onClick={
                            handleButtonClick
                        }
                        className="min-w-[110px] bg-blue-600 text-white hover:bg-blue-700"
                    >
                        Pesan
                    </Button>
                </div>
            </div>
        </div>
    );
}