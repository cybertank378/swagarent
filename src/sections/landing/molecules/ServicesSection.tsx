// File: src/sections/landing/molecules/ServicesSection.tsx

"use client";

import Image from "next/image";

import { JSX } from "react";

import Heading from "@/sections/landing/atomic/Heading";

import Button from "@/shared/component/Button";

import { sendWhatsAppMessage } from "@/libs/utils/sendWhatsAppMessage";

import {
    DriversIcon,
    LockIcon,
    LongTripIcon,
} from "@/shared/component/Icons";

/* =========================================================
 TYPES
========================================================= */

interface Service {
    title: string;
    desc: string;
    icon: JSX.Element;
    image: string;
}

/* =========================================================
 COMPONENT
========================================================= */

export default function ServicesSection() {
    const services: Service[] = [
        {
            title: "Lepas Kunci",

            desc:
                "Kami menyediakan layanan sewa kendaraan langsung saat Anda butuhkan di mana saja.",

            icon:
                <LockIcon size={92} />,

            image:
                "/assets/images/services/service1.png",
        },

        {
            title: "Supir Pribadi",

            desc:
                "Agen profesional kami siap menemani perjalanan Anda dengan aman dan nyaman.",

            icon:
                <DriversIcon />,

            image:
                "/assets/images/services/service2.png",
        },

        {
            title: "Perjalanan Jauh",

            desc:
                "Nikmati perjalanan jauh lebih nyaman dengan armada terbaik kami.",

            icon:
                <LongTripIcon />,

            image:
                "/assets/images/services/service3.png",
        },
    ];

    const handleWhatsAppClick = (
        service: Service,
    ) => {
        const message = `
Halo, saya tertarik dengan layanan *${service.title}*.

Mohon informasikan lebih lanjut mengenai ketersediaan dan harga layanan ini.
`;

        sendWhatsAppMessage(
            message,
        );
    };

    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-6xl px-4">
                {/* =====================================
                    HEADER
                ===================================== */}

                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                        Layanan Kami
                    </p>

                    <Heading level={2}>
                        Layanan yang Kami Tawarkan
                    </Heading>

                    <p className="mt-5 text-base leading-8 text-gray-600">
                        Kami menyediakan berbagai layanan transportasi premium untuk mendukung perjalanan Anda dengan nyaman, aman, dan profesional.
                    </p>
                </div>

                {/* =====================================
                    SERVICE GRID
                ===================================== */}

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {services.map(
                        (
                            service,
                        ) => (
                            <div
                                key={
                                    service.title
                                }
                                className="group relative overflow-hidden rounded-2xl shadow-xl"
                            >
                                {/* =====================
                                    BACKGROUND
                                ===================== */}

                                <div className="absolute inset-0">
                                    <Image
                                        src={
                                            service.image
                                        }
                                        alt={
                                            service.title
                                        }
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>

                                {/* =====================
                                    OVERLAY
                                ===================== */}

                                <div className="absolute inset-0 bg-black/65" />

                                {/* =====================
                                    CONTENT
                                ===================== */}

                                <div className="relative z-10 flex min-h-[360px] flex-col items-center justify-center px-8 py-10 text-center">
                                    <div className="mb-6 text-white">
                                        {
                                            service.icon
                                        }
                                    </div>

                                    <h3 className="mb-4 text-xl font-bold text-white">
                                        {
                                            service.title
                                        }
                                    </h3>

                                    <p className="mb-8 text-sm leading-7 text-gray-100">
                                        {
                                            service.desc
                                        }
                                    </p>

                                    <Button
                                        size="sm"
                                        color="primary"
                                        variant="filled"
                                        onClick={() =>
                                            handleWhatsAppClick(
                                                service,
                                            )
                                        }
                                    >
                                        Selengkapnya
                                    </Button>
                                </div>
                            </div>
                        ),
                    )}
                </div>
            </div>
        </section>
    );
}