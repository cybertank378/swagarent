"use client";

import Image from "next/image";

import { Autoplay } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

/* =========================================================
 LOGOS
========================================================= */

const logos = [
    {
        name: "BMW",

        src: "/assets/logo/bmw.webp",
    },

    {
        name: "Chevrolet",

        src: "/assets/logo/chevrolet.webp",
    },

    {
        name: "Ford",

        src: "/assets/logo/ford.webp",
    },

    {
        name: "Honda",

        src: "/assets/logo/honda.webp",
    },

    {
        name: "Hyundai",

        src: "/assets/logo/hyundai.webp",
    },

    {
        name: "Toyota",

        src: "/assets/logo/toyota.webp",
    },

    {
        name: "Subaru",

        src: "/assets/logo/subaru.webp",
    },

    {
        name: "Skoda",

        src: "/assets/logo/skoda.webp",
    },

    {
        name: "Mercedes-Benz",

        src: "/assets/logo/mercedes.webp",
    },
];

/* =========================================================
 COMPONENT
========================================================= */

export default function BrandSection() {
    return (
        <section className="bg-white py-8">
            <div className="mx-auto max-w-6xl px-4">
                <Swiper
                    modules={[Autoplay]}
                    loop
                    speed={3000}
                    autoplay={{
                        delay: 0,

                        disableOnInteraction: false,

                        pauseOnMouseEnter: true,
                    }}
                    breakpoints={{
                        0: {
                            slidesPerView: 2,
                        },

                        640: {
                            slidesPerView: 3,
                        },

                        768: {
                            slidesPerView: 4,
                        },

                        1024: {
                            slidesPerView: 6,
                        },
                    }}
                >
                    {logos.map((logo) => (
                        <SwiperSlide key={logo.name}>
                            <div className="flex h-20 items-center justify-center opacity-60 transition-opacity duration-300 hover:opacity-100">
                                <Image
                                    src={logo.src}
                                    alt={`${logo.name} logo`}
                                    width={80}
                                    height={80}
                                    className="h-12 w-12 object-contain md:h-16 md:w-16"
                                    loading="lazy"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}
