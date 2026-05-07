"use client";

import React from "react";

import {
    FaPhone,
} from "react-icons/fa";

import ImageBanner from "@/sections/vehicle/molecules/ImageBanner";
import Excluded from "@/sections/vehicle/molecules/Excluded";
import Overview from "@/sections/vehicle/molecules/Overview";
import FAQ from "@/sections/vehicle/molecules/FAQ";
import InfoGroup from "@/sections/vehicle/molecules/InfoGroup";
import Terms from "@/sections/vehicle/molecules/Terms";

import Button from "@/shared/component/Button";

import {
    sendWhatsAppMessage,
} from "@/libs/utils/sendWhatsAppMessage";

import type {
    VehicleDetailResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

/* =========================================================
 TYPES
========================================================= */

interface Props {
    vehicle: VehicleDetailResponseDTO;
}

/* =========================================================
 COMPONENT
========================================================= */

export default function VehicleDetailContent({
                                                 vehicle,
                                             }: Props) {
    const vehicleData =
        vehicle.vehicle;

    const seatsAfterBaggage =
        Math.max(
            vehicleData.seats - 2,
            0,
        );

    const baggage =
        Math.max(
            vehicleData.seats - 5,
            0,
        );

    /* =====================================================
     BOOKING
    ===================================================== */

    const handleBooking = () => {
        const message = `Halo, saya tertarik untuk menyewa mobil *${vehicleData.name}*.

            Berikut detail kendaraan:
            • Transmisi: ${vehicleData.transmission}
            • Bahan Bakar: ${vehicleData.fuel}
            • Jumlah Kursi: ${seatsAfterBaggage}
            • Jumlah Bagasi: ${baggage}
            • Lokasi: ${vehicleData.location}
            
            Apakah unit ini tersedia? Mohon informasinya, terima kasih.`;

        sendWhatsAppMessage(
            message,
        );
    };

    /* =====================================================
     RENDER
    ===================================================== */

    return (
        <div className="mx-auto max-w-5xl space-y-10 px-4">
            {/* =====================================
             BANNER
            ===================================== */}

            <ImageBanner
                image={
                    vehicleData.imageBanner
                }
            />

            {/* =====================================
             TITLE
            ===================================== */}

            <div>
                <h1 className="text-3xl font-bold text-neutral-900">
                    {
                        vehicleData.name
                    }
                </h1>

                <article className="mt-2 text-lg leading-8 text-neutral-500">
                    {
                        vehicleData.subtitle
                    }
                </article>
            </div>

            {/* =====================================
             OVERVIEW
            ===================================== */}

            <Overview
                overview={
                    vehicleData.overview
                }
            />

            {/* =====================================
             INFO GROUP
            ===================================== */}

            <InfoGroup
                transmission={
                    vehicleData.transmission
                }
                fuel={
                    vehicleData.fuel
                }
                seats={
                    seatsAfterBaggage
                }
                baggage={
                    baggage
                }
                location={
                    vehicleData.location
                }
            />

            {/* =====================================
             TERMS & EXCLUDED
            ===================================== */}

            <div className="grid grid-cols-1 gap-8 rounded-xl border border-neutral-200 p-6 md:grid-cols-2">
                <Excluded
                    items={
                        vehicle.excluded.map(
                            (
                                item,
                            ) =>
                                item.content,
                        )
                    }
                />

                <Terms
                    items={
                        vehicle.terms.map(
                            (
                                term,
                            ) =>
                                term.content,
                        )
                    }
                />
            </div>

            {/* =====================================
             FAQ
            ===================================== */}

            <FAQ
                items={
                    vehicle.faqs.map(
                        (
                            item,
                        ) => ({
                            question:
                            item.question,

                            answer:
                            item.answer,
                        }),
                    )
                }
            />

            {/* =====================================
             BOOKING BUTTON
            ===================================== */}

            <div className="mt-12 text-center">
                <Button
                    size="lg"
                    color="primary"
                    variant="filled"
                    leftIcon={
                        FaPhone
                    }
                    onClick={
                        handleBooking
                    }
                >
                    Booking Sekarang via WhatsApp
                </Button>
            </div>
        </div>
    );
}