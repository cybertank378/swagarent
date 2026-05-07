"use client";

import {
    useEffect,
    useState,
} from "react";

import VehicleDetailContent from "@/sections/vehicle/organisms/VehicleDetailContent";

import {
    useVehicleApi,
} from "@/modules/vehicle/presentation/hooks/useVehicleApi";

import type {
    VehicleDetailResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

/* =========================================================
 TYPES
========================================================= */

interface Props {
    slug: string;
}

/* =========================================================
 COMPONENT
========================================================= */

export default function VehicleDetailPage({
                                              slug,
                                          }: Props) {
    const {
        findBySlug,
        loading,
    } = useVehicleApi();

    const [vehicle, setVehicle] =
        useState<VehicleDetailResponseDTO | null>(
            null,
        );

    /* =====================================================
     LOAD VEHICLE
    ===================================================== */

    useEffect(() => {
        const loadVehicle =
            async () => {
                try {
                    const result =
                        await findBySlug({
                            slug,
                        });

                    setVehicle(
                        result,
                    );
                } catch (
                    err
                    ) {
                    console.error(
                        "Gagal memuat detail kendaraan:",
                        err,
                    );
                }
            };

        loadVehicle();
    }, [
        slug,
    ]);

    /* =====================================================
     LOADING
    ===================================================== */

    if (
        loading ||
        !vehicle
    ) {
        return (
            <main className="flex min-h-[50vh] items-center justify-center bg-white">
                <p className="text-neutral-500">
                    Memuat kendaraan...
                </p>
            </main>
        );
    }

    /* =====================================================
     RENDER
    ===================================================== */

    return (
        <main className="bg-white py-8">
            <VehicleDetailContent
                vehicle={vehicle}
            />
        </main>
    );
}