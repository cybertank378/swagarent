// File: src/sections/landing/molecules/TestimonialsSection.tsx

"use client";

import Image from "next/image";

import Heading from "@/sections/landing/atomic/Heading";

import Card from "@/shared/component/Card";

import {
    FaQuoteLeft,
    FaStar,
} from "react-icons/fa";

import {
    Swiper,
    SwiperSlide,
} from "swiper/react";

import {
    Autoplay,
} from "swiper/modules";

/* =========================================================
 TESTIMONIALS
========================================================= */

const testimonials = [
    {
        name: "Melinda Lenny",

        location: "Medan",

        rating: 5,

        message:
            "Pelayanannya sangat memuaskan. Proses sewa mobil cepat dan mudah, kendaraan bersih serta dalam kondisi prima.",

        avatar:
            "/assets/images/users/avatar-1.jpg",
    },

    {
        name: "Jacob Stevan",

        location: "Bandung",

        rating: 4,

        message:
            "Sangat profesional dan ramah. Sopir datang tepat waktu dan sangat membantu selama perjalanan bisnis saya.",

        avatar:
            "/assets/images/users/avatar-2.jpg",
    },

    {
        name: "Roben Musstar",

        location: "Bali",

        rating: 5,

        message:
            "Harga sewa yang kompetitif dengan kualitas pelayanan terbaik. Mobil selalu dalam keadaan bersih dan nyaman.",

        avatar:
            "/assets/images/users/avatar-3.jpg",
    },

    {
        name: "Sinta Prameswari",

        location: "Jakarta",

        rating: 4,

        message:
            "Respon cepat dan sangat membantu. Saya senang dengan kualitas pelayanan dan keramahan tim ORENN.",

        avatar:
            "/assets/images/users/avatar-4.jpg",
    },

    {
        name: "Bagus Santoso",

        location: "Surabaya",

        rating: 5,

        message:
            "Pengalaman menyenangkan! Mobil yang saya sewa sangat nyaman digunakan untuk perjalanan keluarga.",

        avatar:
            "/assets/images/users/avatar-5.jpg",
    },

    {
        name: "Rina Marlina",

        location: "Yogyakarta",

        rating: 3,

        message:
            "Pelayanan memuaskan, proses pemesanan mudah, dan mobil dalam kondisi prima saat diterima.",

        avatar:
            "/assets/images/users/avatar-6.jpg",
    },

    {
        name: "Fajar Nugroho",

        location: "Semarang",

        rating: 4,

        message:
            "Proses sewa sangat transparan tanpa biaya tersembunyi. Terima kasih sudah membantu perjalanan saya.",

        avatar:
            "/assets/images/users/avatar-7.jpg",
    },
];

/* =========================================================
 COMPONENT
========================================================= */

export default function TestimonialsSection() {
    return (
        <section className="bg-white py-10">
            <div className="mx-auto max-w-6xl px-4 text-center">
                <p className="mb-2 text-sm font-medium uppercase tracking-wider text-blue-600">
                    Ulasan Kami
                </p>

                <Heading
                    level={2}
                    className="mb-2 text-gray-700"
                >
                    Apa Kata Mereka?
                </Heading>

                <p className="mb-10 text-sm text-gray-500">
                    Berikut beberapa ulasan dari pelanggan kami, jadilah salah satunya
                </p>

                <Swiper
                    modules={[
                        Autoplay,
                    ]}
                    spaceBetween={
                        24
                    }
                    slidesPerView={
                        1
                    }
                    loop
                    observer
                    observeParents
                    className="mb-10"
                    autoplay={{
                        delay: 4000,
                        disableOnInteraction:
                            false,
                    }}
                    breakpoints={{
                        640: {
                            slidesPerView:
                                1,
                        },

                        768: {
                            slidesPerView:
                                2,
                        },

                        1024: {
                            slidesPerView:
                                3,
                        },
                    }}
                >
                    {testimonials.map(
                        (
                            testimonial,
                        ) => (
                            <SwiperSlide
                                key={
                                    testimonial.name
                                }
                                className="flex justify-center"
                            >
                                <Card className="flex min-h-[320px] w-full max-w-sm flex-col text-left">
                                    <div className="mb-4 flex items-start justify-between">
                                        <FaQuoteLeft className="text-xl text-blue-600" />

                                        <div className="flex space-x-1">
                                            {Array.from(
                                                {
                                                    length:
                                                        5,
                                                },
                                            ).map(
                                                (
                                                    _,
                                                    index,
                                                ) => (
                                                    <FaStar
                                                        key={
                                                            index
                                                        }
                                                        className={
                                                            index <
                                                            testimonial.rating
                                                                ? "text-yellow-400"
                                                                : "text-gray-300"
                                                        }
                                                    />
                                                ),
                                            )}
                                        </div>
                                    </div>

                                    <p className="mb-6 text-sm leading-7 text-gray-600">
                                        {
                                            testimonial.message
                                        }
                                    </p>

                                    <div className="mt-auto flex items-center gap-4">
                                        <div className="relative h-12 w-12 overflow-hidden rounded-full">
                                            <Image
                                                src={
                                                    testimonial.avatar
                                                }
                                                alt={
                                                    testimonial.name
                                                }
                                                fill
                                                className="object-cover"
                                            />
                                        </div>

                                        <div>
                                            <h5 className="font-semibold text-gray-900">
                                                {
                                                    testimonial.name
                                                }
                                            </h5>

                                            <p className="text-xs text-gray-500">
                                                {
                                                    testimonial.location
                                                }
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            </SwiperSlide>
                        ),
                    )}
                </Swiper>
            </div>
        </section>
    );
}