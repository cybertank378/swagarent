// File: src/sections/landing/molecules/VehicleSection.tsx

"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ga } from "@/libs/analytics/ga";
import { gtm } from "@/libs/analytics/gtm";
import { sendWhatsAppMessage } from "@/libs/utils/sendWhatsAppMessage";
import type { VehicleResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import { useVehicleApi } from "@/modules/vehicle/presentation/hooks/useVehicleApi";
import VehicleCardGrid from "@/sections/landing/atomic/VehicleCardGrid";
import VehicleSearchBar from "@/sections/landing/atomic/VehicleSearchBar";
import Button from "@/shared/component/Button";
import { shimmerStyle } from "@/shared/component/SkeletonCard";

/* =========================================================
 TYPES
========================================================= */

interface Props {
    title: string;

    subtitle: string;
}

/* =========================================================
 COMPONENT
========================================================= */

export default function VehicleSection({ title, subtitle }: Props) {
    const router = useRouter();

    const { findAll } = useVehicleApi();

    const [vehicles, setVehicles] = useState<ReadonlyArray<VehicleResponseDTO>>([]);

    const [isLoading, setIsLoading] = useState(true);

    const [filter, setFilter] = useState("");

    /* =====================================================
     LOAD VEHICLES
    ===================================================== */

    useEffect(() => {
        const loadVehicles = async () => {
            try {
                const result = await findAll();

                setVehicles(result ?? []);
            } catch (err) {
                console.error("Gagal memuat kendaraan:", err);
            } finally {
                setIsLoading(false);
            }
        };

        void loadVehicles();
    }, [findAll]);

    /* =====================================================
     TRACK VEHICLE IMPRESSION
    ===================================================== */

    useEffect(() => {
        if (!vehicles.length) {
            return;
        }

        gtm.event("vehicle_view", {
            count: vehicles.length,
        });

        ga.event("vehicle_view", {
            count: vehicles.length,
        });
    }, [vehicles]);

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
     PREVIEW
    ===================================================== */

    const previewVehicles = filteredVehicles.slice(0, 8);

    const shouldShowButton = filteredVehicles.length > 8;

    /* =====================================================
     MAPPED VEHICLES
    ===================================================== */

    const mappedVehicles = previewVehicles.map((vehicle) => ({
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
     VIEW ALL
    ===================================================== */

    const handleViewAllVehicles = () => {
        gtm.event("vehicle_list_view_all_click");

        ga.event("vehicle_list_view_all_click");

        router.push("/vehicle");
    };

    /* =====================================================
     RENDER
    ===================================================== */

    return (
        <section id="vehicle-section" className="bg-neutral-50 py-16">
            <style>{shimmerStyle}</style>

            <div className="mx-auto max-w-7xl px-4">
                {/* =====================================
                 HEADER
                ===================================== */}

                <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-neutral-800">{title}</h2>

                        <p className="text-neutral-500">{subtitle}</p>
                    </div>

                    <VehicleSearchBar filter={filter} setFilterAction={setFilter} />
                </div>

                {/* =====================================
                 GRID
                ===================================== */}

                <div className="mb-8">
                    <VehicleCardGrid
                        vehicles={mappedVehicles}
                        isLoading={isLoading}
                        onBookNowAction={handleBookNow}
                    />
                </div>

                {/* =====================================
                 VIEW ALL
                ===================================== */}

                {!isLoading && shouldShowButton && (
                    <div className="text-center">
                        <Button
                            variant="filled"
                            color="primary"
                            size="md"
                            onClick={handleViewAllVehicles}
                        >
                            Lihat Semua Kendaraan
                        </Button>
                    </div>
                )}
            </div>
        </section>
    );
}
