"use client";

import Image from "next/image";
import type { MouseEvent } from "react";
import { FaCogs, FaGasPump, FaMapMarkerAlt, FaPhone, FaSuitcase, FaUsers } from "react-icons/fa";
import Button from "@/sections/vehicle/atomic/Button";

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

export default function Card({ vehicle, onBookNow }: Props) {
    const handleButtonClick = (e: MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        onBookNow?.();
    };

    const bagasi = Math.max(vehicle.seats - 5, 0);
    const passenger = Math.max(vehicle.seats - 2, 0);

    return (
        <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow pointer-events-auto">
            {/* 🔷 Bagian atas: background + mobil */}
            <div className="relative w-full aspect-[4/3] overflow-hidden">
                {/* 🖼️ Background image dengan next/image */}
                <Image
                    src="/assets/images/background/cars-bg.png"
                    alt="Background"
                    fill
                    className="object-cover z-0"
                    priority
                />

                {/* 🚗 Gambar mobil */}
                <div className="absolute inset-0 flex items-end justify-center z-10">
                    <div className="relative w-[240px] md:w-[300px] h-[220px]">
                        <Image
                            src={vehicle.image}
                            alt={vehicle.name}
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, 33vw"
                            priority
                        />
                    </div>
                </div>
            </div>

            {/* 🔽 Info kendaraan */}
            <div className="p-4">
                <h3 className="text-base font-semibold text-neutral-900 mb-1">{vehicle.name}</h3>
                <p className="text-xs text-neutral-500 flex items-center mb-3">
                    <FaMapMarkerAlt className="mr-1" /> {vehicle.location}
                </p>

                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-neutral-700 border-t border-b border-neutral-200 py-3 mb-4">
                    <div className="flex items-center gap-1">
                        <FaCogs className="text-sm" />
                        <span className="whitespace-nowrap">{vehicle.transmission}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaGasPump className="text-sm" />
                        <span className="whitespace-nowrap">{vehicle.fuel}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaUsers className="text-sm" />
                        <span>
                            <strong>{passenger}</strong> seats
                        </span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaSuitcase className="text-sm" />
                        <span>
                            <strong>{bagasi}</strong> bagasi
                        </span>
                    </div>
                </div>

                <div className="flex justify-between items-center">
                    <div className="text-xs text-neutral-500">
                        From{" "}
                        <span className="text-[18px] font-bold text-neutral-800 leading-none block">
                            {vehicle.price}
                        </span>
                    </div>
                    <Button
                        className="bg-blue-500 text-white text-xs rounded-lg px-4 py-2 hover:bg-blue-600 font-medium flex items-center gap-1"
                        onClickAction={handleButtonClick}
                        label={
                            <>
                                <FaPhone className="text-sm" /> Pesan
                            </>
                        }
                    />
                </div>
            </div>
        </div>
    );
}
