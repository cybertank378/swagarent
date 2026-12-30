// File: src/sections/landing/molecules/BookingSection.tsx

"use client";

import type React from "react";
import { useState } from "react";

import { FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { ga } from "@/libs/analytics/ga";
import { gtm } from "@/libs/analytics/gtm";
import { sendWhatsAppMessage } from "@/libs/utils/sendWhatsAppMessage";
import Button from "@/shared-ui/components/Button";

export default function BookingSection() {
    const [activeTab, setActiveTab] = useState("Supir Pribadi");

    const [pickup, setPickup] = useState("");

    const [dropoff, setDropoff] = useState("");

    const [estimate, setEstimate] = useState("");

    const tabs = [
        {
            key: "Supir Pribadi",

            label: "Supir Pribadi",
        },

        {
            key: "Perjalanan Jauh",

            label: "Perjalanan Jauh",
        },
    ];

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();

        gtm.event("booking_form_submit", {
            service_type: activeTab,
            pickup,
            destination: dropoff,
        });

        ga.event("booking_form_submit", {
            service_type: activeTab,
            pickup,
            destination: dropoff,
        });

        const message = `
Halo, saya ingin melakukan pemesanan layanan *${activeTab}*.

Berikut detailnya:
🚗 Penjemputan: ${pickup || "-"}

📍 Tujuan: ${dropoff || "-"}

⏱️ Estimasi Waktu: ${estimate || "-"}

Mohon informasi ketersediaannya ya, terima kasih!
`;

        sendWhatsAppMessage(message);
    };

    return (
        <section id="booking-section" className="bg-gray-200 py-3">
            <div className="mx-auto max-w-5xl rounded-lg bg-blue-50 p-6 shadow-md">
                {/* =====================================
                 SEO CONTENT
                ===================================== */}

                <div className="mb-6 text-center">
                    <h2 className="text-2xl font-bold text-gray-900">
                        Booking Rental Mobil Jakarta & Jabodetabek
                    </h2>

                    <p className="mt-2 text-gray-600">
                        Pesan kendaraan favorit Anda dengan mudah untuk kebutuhan perjalanan harian,
                        bisnis, wisata, maupun perjalanan luar kota di wilayah Jakarta, Bekasi,
                        Depok, Tangerang, dan Bogor.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="rounded-lg border border-blue-500 bg-white"
                >
                    {/* =====================================
                     TABS
                    ===================================== */}

                    <div className="flex border-b border-gray-200">
                        {tabs.map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key)}
                                type="button"
                                className={`px-4 py-2 text-sm font-medium ${
                                    activeTab === tab.key
                                        ? "border-b-2 border-blue-600 text-blue-600"
                                        : "text-gray-500 hover:text-blue-600"
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* =====================================
                     INPUTS
                    ===================================== */}

                    <div className="grid grid-cols-1 items-end gap-4 p-4 md:grid-cols-5">
                        <div>
                            <label htmlFor="pickup" className="text-xs font-semibold text-gray-700">
                                Lokasi Penjemputan
                            </label>

                            <div className="mt-1 flex items-center">
                                <FaMapMarkerAlt className="mr-2 text-gray-500" />

                                <input
                                    id="pickup"
                                    type="text"
                                    placeholder="Masukkan lokasi penjemputan"
                                    value={pickup}
                                    onChange={(e) => setPickup(e.target.value)}
                                    className="w-full rounded border border-gray-300 px-2 py-1 text-sm placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="dropoff"
                                className="text-xs font-semibold text-gray-700"
                            >
                                Lokasi Tujuan
                            </label>

                            <div className="mt-1 flex items-center">
                                <FaMapMarkerAlt className="mr-2 text-gray-500" />

                                <input
                                    id="dropoff"
                                    type="text"
                                    placeholder="Masukkan lokasi tujuan"
                                    value={dropoff}
                                    onChange={(e) => setDropoff(e.target.value)}
                                    className="w-full rounded border border-gray-300 px-2 py-1 text-sm placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="estimate"
                                className="text-xs font-semibold text-gray-700"
                            >
                                Estimasi Waktu
                            </label>

                            <div className="mt-1 flex items-center">
                                <FaClock className="mr-2 text-gray-500" />

                                <input
                                    id="estimate"
                                    type="text"
                                    placeholder="Contoh: 2 jam"
                                    value={estimate}
                                    onChange={(e) => setEstimate(e.target.value)}
                                    className="w-full rounded border border-gray-300 px-2 py-1 text-sm placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Button
                                type="submit"
                                variant="filled"
                                color="primary"
                                size="md"
                                className="w-full md:w-auto"
                            >
                                Sewa Sekarang
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    );
}
