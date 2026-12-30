// Files: src/sections/landing/molecules/HeroSection.tsx

"use client";

import Image from "next/image";

import { ga } from "@/libs/analytics/ga";
import { gtm } from "@/libs/analytics/gtm";

import Carousel from "@/sections/landing/atoms/Carousel";
import Heading from "@/sections/landing/atoms/Heading";

import Button from "@/shared-ui/components/Button";

/* =========================================================
 SLIDES
========================================================= */

const slides = [
    {
        title: "Rental Mobil Jakarta & Jabodetabek Terpercaya",

        subtitle:
            "Swaga Rent menyediakan layanan rental mobil harian, mingguan, dan bulanan dengan armada lengkap, harga transparan, serta proses booking cepat untuk wilayah Jakarta, Bekasi, Depok, Tangerang, dan Bogor.",

        imageFront: "/assets/images/cars/mobile1.png",

        imageBack: "/assets/images/hero/world-map.png",
    },

    {
        title: "Kenyamanan dan Keamanan Dalam Setiap Perjalanan",

        subtitle:
            "Nikmati pengalaman berkendara yang nyaman dengan armada terawat, layanan profesional, dan dukungan customer service yang siap membantu kapan saja.",

        imageFront: "/assets/images/cars/hero-pajero.png",

        imageBack: "/assets/images/background/bg-pin-location.png",
    },
];

/* =========================================================
 COMPONENT
========================================================= */

export default function HeroSection() {
    const scrollToElement = (elementId: string) => {
        document.getElementById(elementId)?.scrollIntoView({
            behavior: "smooth",

            block: "start",
        });
    };

    const handleBookingClick = () => {
        ga.event("hero_booking_click");

        gtm.event("hero_booking_click");

        scrollToElement("booking-section");
    };

    const handleVehicleClick = () => {
        ga.event("hero_vehicle_click");

        gtm.event("hero_vehicle_click");

        scrollToElement("vehicle-section");
    };

    return (
        <section className="bg-white py-16">
            <Carousel>
                {slides.map((slide, index) => (
                    <div
                        key={slide.title}
                        className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2"
                    >
                        {/* =================================
                         LEFT
                        ================================= */}

                        <div className="space-y-5">
                            <Heading
                                level={index === 0 ? 1 : 2}
                                className="text-start text-gray-900"
                            >
                                {slide.title}
                            </Heading>

                            <p className="max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
                                {slide.subtitle}
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                                <Button
                                    color="primary"
                                    variant="filled"
                                    size="md"
                                    onClick={handleBookingClick}
                                >
                                    Booking Sekarang
                                </Button>

                                <Button
                                    color="secondary"
                                    variant="outline"
                                    size="md"
                                    onClick={handleVehicleClick}
                                >
                                    Lihat Armada
                                </Button>
                            </div>
                        </div>

                        {/* =================================
                         RIGHT
                        ================================= */}

                        <div className="relative flex min-h-100 w-full items-center justify-center">
                            <Image
                                src={slide.imageBack}
                                alt="Peta layanan rental mobil Jakarta dan Jabodetabek"
                                fill
                                className="rounded-lg object-contain"
                                priority={index === 0}
                                sizes="(min-width: 768px) 50vw, 100vw"
                            />

                            <div className="absolute bottom-0 right-10 w-77 md:w-88 lg:w-110">
                                <Image
                                    src={slide.imageFront}
                                    alt={
                                        index === 0
                                            ? "Rental mobil Jakarta dan Jabodetabek"
                                            : "Armada rental mobil premium Swaga Rent"
                                    }
                                    width={440}
                                    height={275}
                                    className="h-auto w-full object-contain"
                                    priority={index === 0}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </Carousel>
        </section>
    );
}
