// File: src/sections/vehicle/organisms/VehicleSearchForm.tsx

"use client";

import {
    useState,
} from "react";

import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaUser,
} from "react-icons/fa";

import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";

import Button from "@/sections/vehicle/atomic/Button";

import {
    sendWhatsAppMessage,
} from "@/libs/utils/sendWhatsAppMessage";

/* =========================================================
 DATA
========================================================= */

const kotaList = [
    "Jakarta Pusat",
    "Jakarta Utara",
    "Jakarta Barat",
    "Jakarta Timur",
    "Jakarta Selatan",
    "Depok",
    "Bogor",
    "Tangerang",
    "Tangerang Selatan",
    "Bekasi",
];

/* =========================================================
 COMPONENT
========================================================= */

export default function VehicleSearchForm() {
    const [pickup, setPickup] =
        useState("");

    const [dropOff, setDropOff] =
        useState("");

    const [pickupDate, setPickupDate] =
        useState<Date | null>(
            null,
        );

    const [returnDate, setReturnDate] =
        useState<Date | null>(
            null,
        );

    const [activeTab, setActiveTab] =
        useState(
            "Semua Mobil",
        );

    /* =====================================================
     HANDLE WHATSAPP
    ===================================================== */

    const handleSendWhatsApp =
        () => {
            const formatDate = (
                date: Date | null,
            ) =>
                date
                    ? date.toLocaleDateString(
                        "id-ID",
                    )
                    : "-";

            const message = `
Halo Admin, saya ingin memesan kendaraan:

• Lokasi Jemput: ${pickup || "-"}
• Lokasi Kembali: ${dropOff || "-"}
• Tanggal Jemput: ${formatDate(pickupDate)}
• Tanggal Kembali: ${formatDate(returnDate)}
            `.trim();

            sendWhatsAppMessage(
                message,
            );
        };

    /* =====================================================
     RENDER
    ===================================================== */

    return (
        <div className="relative z-10 mx-auto -mb-20 mt-6 w-full max-w-6xl rounded-xl bg-white p-5 shadow-md">
            {/* =====================================
             FILTER TABS
            ===================================== */}

            <div className="mb-5 flex space-x-4">
                {[
                    "Semua Mobil",
                    "Mobil Baru",
                ].map(
                    (
                        label,
                    ) => (
                        <Button
                            key={
                                label
                            }
                            label={
                                label
                            }
                            onClickAction={() =>
                                setActiveTab(
                                    label,
                                )
                            }
                            className={`rounded-full px-4 py-2 text-sm font-medium ${
                                activeTab ===
                                label
                                    ? "bg-blue-500 text-white"
                                    : "text-neutral-900 hover:text-blue-600"
                            }`}
                        />
                    ),
                )}

                <Button
                    onClickAction={
                        handleSendWhatsApp
                    }
                    className="ml-auto bg-transparent p-0 text-neutral-500 hover:text-green-600"
                    label={
                        <span className="flex items-center text-sm">
                            <FaUser className="mr-2" />
                            Butuh informasi tambahan?
                        </span>
                    }
                />
            </div>

            {/* =====================================
             FORM
            ===================================== */}

            <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-end">
                {/* =============================
                 PICKUP
                ============================= */}

                <div className="flex w-full flex-col lg:w-1/5">
                    <label className="mb-1 flex items-center gap-2 text-sm font-medium text-neutral-900">
                        <FaMapMarkerAlt />
                        Lokasi Penjemputan
                    </label>

                    <select
                        value={
                            pickup
                        }
                        onChange={(
                            e,
                        ) =>
                            setPickup(
                                e.target
                                    .value,
                            )
                        }
                        className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm text-black"
                    >
                        <option value="">
                            Pilih kota jemput
                        </option>

                        {kotaList.map(
                            (
                                kota,
                            ) => (
                                <option
                                    key={
                                        kota
                                    }
                                    value={
                                        kota
                                    }
                                >
                                    {
                                        kota
                                    }
                                </option>
                            ),
                        )}
                    </select>
                </div>

                {/* =============================
                 DROP OFF
                ============================= */}

                <div className="flex w-full flex-col lg:w-1/5">
                    <label className="mb-1 flex items-center gap-2 text-sm font-medium text-neutral-900">
                        <FaMapMarkerAlt />
                        Lokasi Pengembalian
                    </label>

                    <select
                        value={
                            dropOff
                        }
                        onChange={(
                            e,
                        ) =>
                            setDropOff(
                                e.target
                                    .value,
                            )
                        }
                        className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm text-black"
                    >
                        <option value="">
                            Pilih kota kembali
                        </option>

                        {kotaList.map(
                            (
                                kota,
                            ) => (
                                <option
                                    key={
                                        kota
                                    }
                                    value={
                                        kota
                                    }
                                >
                                    {
                                        kota
                                    }
                                </option>
                            ),
                        )}
                    </select>
                </div>

                {/* =============================
                 PICKUP DATE
                ============================= */}

                <div className="flex w-full flex-col lg:w-1/5">
                    <label className="mb-1 flex items-center gap-2 text-sm font-medium text-neutral-900">
                        <FaCalendarAlt />
                        Tanggal Jemput
                    </label>

                    <DatePicker
                        selected={
                            pickupDate
                        }
                        onChange={(
                            date: Date | null,
                        ) =>
                            setPickupDate(
                                date,
                            )
                        }
                        dateFormat="dd MMMM yyyy"
                        placeholderText="Pilih tanggal jemput"
                        className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm text-black"
                        wrapperClassName="w-full"
                    />
                </div>

                {/* =============================
                 RETURN DATE
                ============================= */}

                <div className="flex w-full flex-col lg:w-1/5">
                    <label className="mb-1 flex items-center gap-2 text-sm font-medium text-neutral-900">
                        <FaCalendarAlt />
                        Tanggal Kembali
                    </label>

                    <DatePicker
                        selected={
                            returnDate
                        }
                        onChange={(
                            date: Date | null,
                        ) =>
                            setReturnDate(
                                date,
                            )
                        }
                        dateFormat="dd MMMM yyyy"
                        placeholderText="Pilih tanggal kembali"
                        className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm text-black"
                        wrapperClassName="w-full"
                    />
                </div>

                {/* =============================
                 BUTTON
                ============================= */}

                <div className="w-full lg:w-1/5">
                    <Button
                        label="Cari Kendaraan"
                        onClickAction={
                            handleSendWhatsApp
                        }
                        className="h-full w-full rounded-md bg-blue-500 py-3 text-sm text-white hover:bg-blue-600"
                    />
                </div>
            </div>
        </div>
    );
}