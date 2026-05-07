// File: src/sections/landing/molecules/ContactSection.tsx

"use client";

import Link from "next/link";

import {
    FaEnvelope,
    FaMapMarkerAlt,
    FaPhone,
} from "react-icons/fa";

import Heading from "@/sections/landing/atomic/Heading";

import Button from "@/shared/component/Button";

export default function ContactSection() {
    return (
        <section className="bg-gray-50 py-10">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 md:grid-cols-2">
                {/* =====================================
                    CONTACT INFO
                ===================================== */}

                <div className="space-y-6">
                    <p className="text-sm font-medium uppercase tracking-wider text-blue-600">
                        Hubungi Kami
                    </p>

                    <Heading
                        level={2}
                        className="text-left"
                    >
                        Informasi Kontak
                    </Heading>

                    <p className="max-w-md text-gray-500">
                        Jika Anda memerlukan konsultasi dengan kami, silakan kirim pesan atau hubungi kami. Kami akan merespons secepat mungkin.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center space-x-3 text-gray-600">
                            <FaEnvelope className="text-blue-600" />

                            <span>
                                costumerservice@tara.com
                            </span>
                        </div>

                        <div className="flex items-center space-x-3 text-gray-600">
                            <FaPhone className="text-blue-600" />

                            <span>
                                +62 852-8102-9678
                            </span>
                        </div>

                        <div className="flex items-start space-x-3 text-gray-600">
                            <FaMapMarkerAlt className="mt-1 text-blue-600" />

                            <div className="leading-tight">
                                Jl H Nawawi RT 02 RW 02 No 107 Cirimekar
                                <br />
                                Cibinong 16917
                            </div>
                        </div>
                    </div>

                    <Link href="/contact">
                        <Button
                            variant="filled"
                            color="primary"
                            size="md"
                            className="mt-6"
                        >
                            Lihat Lokasi Kantor
                        </Button>
                    </Link>
                </div>

                {/* =====================================
                    MAP
                ===================================== */}

                <div className="h-80 w-full">
                    <iframe
                        className="h-full w-full rounded border border-gray-300"
                        src="https://maps.google.com/maps?q=-6.4701736,106.8506243&z=17&output=embed"
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        style={{ border: 0 }}
                    />
                </div>
            </div>
        </section>
    );
}