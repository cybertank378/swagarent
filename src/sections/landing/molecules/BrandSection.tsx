"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import Image from "next/image";
import { Autoplay } from "swiper/modules";

const logos = [
    "/assets/logo/bmw.webp",
    "/assets/logo/chevrolet.webp",
    "/assets/logo/ford.webp",
    "/assets/logo/honda.webp",
    "/assets/logo/hyundai.webp",
    "/assets/logo/toyota.webp",
    "/assets/logo/subaru.webp",
    "/assets/logo/skoda.webp",
    "/assets/logo/mercedes.webp",
];

export default function BrandSection() {
    return (
        <section className="py-8 bg-white">
            <div className="max-w-6xl mx-auto">
                <Swiper
                    modules={[Autoplay]}
                    slidesPerView={4}
                    spaceBetween={3}
                    loop
                    autoplay={{
                        delay: 1000,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        640: { slidesPerView: 3 },
                        768: { slidesPerView: 4 },
                        1024: { slidesPerView: 6 },
                    }}
                >
                    {logos.map((logo, idx) => (
                        <SwiperSlide key={idx}>
                            <div className="flex justify-center items-center h-20 opacity-60 hover:opacity-100 transition">
                                <Image
                                    src={logo}
                                    alt="Brand Logo"
                                    width={60}
                                    height={60}
                                    className="object-contain h-12 w-12"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}
