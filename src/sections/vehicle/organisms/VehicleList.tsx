// File: src/sections/vehicle/organisms/VehicleList.tsx
// File: src/sections/vehicle/organisms/VehicleList.tsx

"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { sendWhatsAppMessage } from "@/libs/utils/sendWhatsAppMessage";
import type { VehicleResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import type { useVehicleApi } from "@/modules/vehicle/presentation/hooks/useVehicleApi";
import VehicleCardGrid from "@/sections/landing/atoms/VehicleCardGrid";
import VehicleSearchBar from "@/sections/landing/atoms/VehicleSearchBar";

interface Props {
    api: ReturnType<typeof useVehicleApi>;
}

/* =========================================================
 TYPES
========================================================= */

interface VehicleCardItem {
    slug: string;

    name: string;

    imageBanner: string;

    location: string;

    fuel: string;

    transmission: string;

    seats: number;

    price: string;
}

/* =========================================================
 COMPONENT
========================================================= */

export default function VehicleList({ api }: Props) {
    const { findAll, loading } = api;
    const findAllRef = useRef(findAll);
    findAllRef.current = findAll;

    const [filter, setFilter] = useState("");

    const [vehicles, setVehicles] = useState<ReadonlyArray<VehicleResponseDTO>>([]);

    /* =====================================================
     LOAD VEHICLES
    ===================================================== */

    useEffect(() => {
        let active = true;
        const loadVehicles = async () => {
            try {
                const result = await findAllRef.current();

                if (active) {
                    setVehicles(result ?? []);
                }
            } catch (err) {
                console.error("Gagal memuat data kendaraan:", err);
            }
        };

        void loadVehicles();
        return () => {
            active = false;
        };
    }, []);

    /* =====================================================
     BOOK NOW
    ===================================================== */

    const handleBookNow = (name: string) => {
        const message = `Halo Admin, saya tertarik untuk menyewa kendaraan *${name}*. Mohon informasinya.`;

        sendWhatsAppMessage(message);
    };

    /* =====================================================
     FILTERED VEHICLES
    ===================================================== */

    const filteredVehicles = useMemo(() => {
        return vehicles
            .filter((vehicle) => vehicle.name.toLowerCase().includes(filter.toLowerCase()))
            .sort((a, b) => a.pricePerDay - b.pricePerDay);
    }, [vehicles, filter]);

    /* =====================================================
     MAPPED VEHICLES
    ===================================================== */

    const mappedVehicles: VehicleCardItem[] = filteredVehicles.map((vehicle) => ({
        slug: vehicle.slug,

        name: vehicle.name,

        imageBanner: vehicle.imageBanner,

        location: vehicle.location,

        fuel: vehicle.fuel,

        transmission: vehicle.transmission,

        seats: vehicle.seats,

        price: new Intl.NumberFormat("id-ID", {
            style: "currency",

            currency: "IDR",

            maximumFractionDigits: 0,
        }).format(vehicle.pricePerDay),
    }));

    /* =====================================================
     RENDER
    ===================================================== */

    return (
        <section className="bg-neutral-50 py-16">
            <div className="mx-auto max-w-7xl px-4">
                {/* =====================================
                 HEADER
                ===================================== */}

                <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-neutral-800">
                            Pilihan Kendaraan Kami
                        </h2>

                        <p className="text-neutral-500">
                            Wujudkan perjalanan impian Anda dengan kendaraan terbaik dari kami
                        </p>
                    </div>

                    <VehicleSearchBar filter={filter} setFilterAction={setFilter} />
                </div>

                {/* =====================================
                 GRID
                ===================================== */}

                <VehicleCardGrid
                    vehicles={mappedVehicles}
                    isLoading={loading}
                    filter={filter}
                    onBookNowAction={handleBookNow}
                />
            </div>
        </section>
    );
}
