// File: src/sections/landing/molecules/AdvantagesSection.tsx

"use client";

import {
    FaCalendarAlt,
    FaCar,
    FaDollarSign,
    FaHeadset,
    FaMobileAlt,
} from "react-icons/fa";

import Heading from "@/sections/landing/atomic/Heading";

import Card from "@/shared/component/Card";

/* =========================================================
 DATA
========================================================= */

const rowOne = [
    {
        title: "Harga Kompetitif",

        desc:
            "Tarif terjangkau tanpa biaya tersembunyi. Apa yang Anda lihat adalah apa yang Anda bayar.",

        icon:
            <FaDollarSign />,
    },

    {
        title: "Dukungan 24/7",

        desc:
            "Kami siap membantu Anda kapan saja, siang maupun malam.",

        icon:
            <FaHeadset />,
    },

    {
        title: "Proses Booking Mudah",

        desc:
            "Pesan kendaraan dengan mudah melalui online, telepon, atau langsung.",

        icon:
            <FaMobileAlt />,
    },
];

const rowTwo = [
    {
        title: "Durasi Sewa Fleksibel",

        desc:
            "Atur sendiri durasi sewa kendaraan sesuai kebutuhan perjalanan Anda.",

        icon:
            <FaCalendarAlt />,
    },

    {
        title: "Armada Terawat",

        desc:
            "Setiap kendaraan diservis secara rutin untuk performa dan keamanan optimal.",

        icon:
            <FaCar />,
    },
];

/* =========================================================
 COMPONENT
========================================================= */

export default function AdvantagesSection() {
    return (
        <section className="bg-gray-50 py-16">
            <div className="mx-auto max-w-6xl px-4">
                {/* =====================================
                    HEADER
                ===================================== */}

                <p className="mb-2 text-center text-sm font-medium uppercase tracking-wider text-blue-600">
                    Keunggulan
                </p>

                <Heading level={2}>
                    Kenapa Memilih Kami?
                </Heading>

                <p className="mx-auto mb-10 max-w-2xl text-center text-gray-500">
                    Kami memberikan berbagai keunggulan dan jaminan pelayanan terbaik saat Anda menyewa kendaraan bersama kami.
                </p>

                {/* =====================================
                    ROW ONE
                ===================================== */}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {rowOne.map((item) => (
                        <Card
                            key={item.title}
                            className="flex h-64 flex-col items-center justify-center space-y-4 text-center"
                        >
                            <div className="text-4xl text-blue-600">
                                {item.icon}
                            </div>

                            <h5 className="text-lg font-semibold text-gray-900">
                                {item.title}
                            </h5>

                            <p className="text-sm text-gray-500">
                                {item.desc}
                            </p>
                        </Card>
                    ))}
                </div>

                {/* =====================================
                    ROW TWO
                ===================================== */}

                <div className="mt-6 flex flex-col items-center gap-6 md:flex-row md:justify-center">
                    {rowTwo.map((item) => (
                        <Card
                            key={item.title}
                            className="flex h-64 w-full max-w-[360px] flex-col items-center justify-center space-y-4 text-center"
                        >
                            <div className="text-4xl text-blue-600">
                                {item.icon}
                            </div>

                            <h5 className="text-lg font-semibold text-gray-900">
                                {item.title}
                            </h5>

                            <p className="text-sm text-gray-500">
                                {item.desc}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}