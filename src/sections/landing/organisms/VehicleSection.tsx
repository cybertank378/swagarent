// Files: src/sections/landing/organisms/VehicleSection.tsx

"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ga } from "@/libs/analytics/ga";
import { gtm } from "@/libs/analytics/gtm";
import { sendWhatsAppMessage } from "@/libs/utils/sendWhatsAppMessage";
import type { VehicleResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import { useVehicleApi } from "@/modules/vehicle/presentation/hooks/useVehicleApi";
import VehicleCardGrid from "@/sections/landing/atoms/VehicleCardGrid";
import Button from "@/shared-ui/components/Button";
import { shimmerStyle } from "@/shared-ui/components/SkeletonCard";

/* =========================================================
 TYPES
========================================================= */

interface Props {
    title: string;

    subtitle: string;

    whatsappNumber?: string;
}

/* =========================================================
 COMPONENT
========================================================= */

export default function VehicleSection({ title, subtitle, whatsappNumber }: Props) {
    const router = useRouter();

    const { findAll } = useVehicleApi();
    const findAllRef = useRef(findAll);
    findAllRef.current = findAll;

    const [vehicles, setVehicles] = useState<ReadonlyArray<VehicleResponseDTO>>([]);

    const [isLoading, setIsLoading] = useState(true);

    const [filter, setFilter] = useState("");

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
                console.error("Gagal memuat kendaraan:", err);
            } finally {
                if (active) {
                    setIsLoading(false);
                }
            }
        };

        void loadVehicles();
        return () => {
            active = false;
        };
    }, []);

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
        const digits = whatsappNumber?.replace(/\D/g, "") || undefined;

        sendWhatsAppMessage(message, digits);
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

    const previewVehicles = filteredVehicles.slice(0, 6);

    const shouldShowButton = filteredVehicles.length > 6;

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

        isFeatured: vehicle.isFeatured,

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
        <section id="vehicle-section" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <style>{shimmerStyle}</style>

            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <span className="text-xs font-bold tracking-wider text-amberaccent uppercase">
                        {subtitle}
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-extrabold text-obsidian sm:text-3xl">
                        {title}
                    </h2>
                </div>

                <button
                    type="button"
                    onClick={handleViewAllVehicles}
                    className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-obsidian transition-colors hover:text-amberaccent"
                >
                    Lihat semua armada
                    <span aria-hidden="true">→</span>
                </button>
            </div>

            <div className="mb-8">
                <VehicleCardGrid
                    vehicles={mappedVehicles}
                    isLoading={isLoading}
                    onBookNowAction={handleBookNow}
                />
            </div>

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
        </section>
    );
}
