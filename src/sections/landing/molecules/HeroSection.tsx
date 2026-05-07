// Files: src/sections/landing/molecules/HeroSection.tsx

"use client";

import Image from "next/image";

import Carousel from "@/sections/landing/atomic/Carousel";

import Heading from "@/sections/landing/atomic/Heading";

import Button from "@/shared/component/Button";

/* =========================================================
 SLIDES
========================================================= */

const slides = [
    {
        title:
            "Kami Telah Menyiapkan Mobil Untuk Perjalanan Anda",

        subtitle:
            "Kami memiliki berbagai jenis mobil yang siap menemani perjalanan Anda ke mana saja.",

        imageFront:
            "/assets/images/cars/mobile1.png",

        imageBack:
            "/assets/images/hero/world-map.png",
    },

    {
        title:
            "Kenyamanan dan Keamanan Dalam Setiap Perjalanan",

        subtitle:
            "Pesan kendaraan favorit Anda hanya dalam beberapa klik.",

        imageFront:
            "/assets/images/cars/hero-pajero.png",

        imageBack:
            "/assets/images/background/bg-pin-location.png",
    },
];

/* =========================================================
 COMPONENT
========================================================= */

export default function HeroSection() {
    return (
        <section className="bg-white py-16">
            <Carousel>
                {slides.map(
                    ( slide,idx) => (
                        <div
                            key={  idx }
                            className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2"
                        >
                            {/* =================================
							 LEFT
							================================= */}

                            <div className="space-y-4">
                                <Heading  level={ 1 }  className="text-start text-gray-900">
                                    {
                                        slide.title
                                    }
                                </Heading>

                                <p className="text-gray-600"> { slide.subtitle } </p>

                                <div className="mt-4 flex space-x-3">
                                    <Button
                                        color="primary"
                                        variant="filled"
                                        size="md"
                                    >
                                        Hubungi Kami
                                    </Button>

                                    <Button
                                        color="secondary"
                                        variant="outline"
                                        size="md"
                                    >
                                        Lihat
                                        Mobil
                                    </Button>
                                </div>
                            </div>

                            {/* =================================
							 RIGHT
							================================= */}

                            <div className="relative flex min-h-[400px] w-full items-center justify-center">
                                <Image
                                    src={ slide.imageBack }
                                    alt="Peta Latar"
                                    fill
                                    className="rounded-lg object-contain"
                                    priority={idx === 0 }
                                    sizes="(min-width: 768px) 50vw, 100vw"
                                />

                                <div className="absolute bottom-0 right-10 w-[308px] md:w-[352px] lg:w-[440px]">
                                    <Image
                                        src={ slide.imageFront }
                                        alt="Mobil"
                                        width={ 440 }
                                        height={ 275 }
                                        className="h-auto w-full object-contain"
                                        priority={idx === 0 }
                                    />
                                </div>
                            </div>
                        </div>
                    ),
                )}
            </Carousel>
        </section>
    );
}