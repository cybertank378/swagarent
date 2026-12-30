// Files: src/app/(protected)/dashboard/components/AdminOverviewInteractive.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiArrowRight, FiCalendar, FiTruck } from "react-icons/fi";

interface BookingRow {
    id: string;
    customerName: string;
    vehicleName: string;
    status: string;
    totalPrice: number;
}

interface VehiclePreviewRow {
    id: string;
    slug: string;
    name: string;
    imageBanner: string;
    status: string;
    transmission: string;
    seats: number;
    pricePerDay: number;
    isActive: boolean;
}

interface StatusBreakdownItem {
    key: string;
    label: string;
    count: number;
    barClass: string;
}

interface AdminOverviewInteractiveProps {
    recentBookings: BookingRow[];
    fleetPreview: VehiclePreviewRow[];
    statusBreakdown: StatusBreakdownItem[];
    totalVehicles: number;
}

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(amount);
}

const BOOKING_STATUS_BADGE: Record<string, string> = {
    PENDING: "bg-amber-100 text-amber-800 border-amber-200",
    CONFIRMED: "bg-sky-50 text-sky-700 border-sky-200",
    ONGOING: "bg-slate-900 text-white border-slate-900",
    COMPLETED: "bg-emerald-50 text-emerald-700 border-emerald-200",
    CANCELLED: "bg-red-50 text-red-700 border-red-200",
};

export function AdminOverviewInteractive({
    recentBookings,
    fleetPreview,
    statusBreakdown,
    totalVehicles,
}: AdminOverviewInteractiveProps) {
    const [activeTab, setActiveTab] = useState<"BOOKINGS" | "FLEET">("BOOKINGS");

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Main Interactive Panel (8 cols) */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-alabaster/70 px-5 py-3">
                    <div
                        role="tablist"
                        aria-label="Ringkasan data operasional"
                        className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "BOOKINGS"}
                            onClick={() => setActiveTab("BOOKINGS")}
                            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                                activeTab === "BOOKINGS"
                                    ? "bg-obsidian text-white"
                                    : "text-slate-600 hover:text-obsidian"
                            }`}
                        >
                            <FiCalendar className="h-3.5 w-3.5" aria-hidden="true" />
                            Booking Terbaru ({recentBookings.length})
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "FLEET"}
                            onClick={() => setActiveTab("FLEET")}
                            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                                activeTab === "FLEET"
                                    ? "bg-obsidian text-white"
                                    : "text-slate-600 hover:text-obsidian"
                            }`}
                        >
                            <FiTruck className="h-3.5 w-3.5" aria-hidden="true" />
                            Armada ({fleetPreview.length})
                        </button>
                    </div>

                    <Link
                        href={
                            activeTab === "BOOKINGS" ? "/dashboard/bookings" : "/dashboard/vehicles"
                        }
                        className="inline-flex items-center gap-1 text-xs font-bold text-amberaccent transition-colors hover:text-amberhover"
                    >
                        Lihat semua
                        <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                </div>

                {activeTab === "BOOKINGS" ? (
                    recentBookings.length === 0 ? (
                        <div className="px-6 py-12 text-center">
                            <p className="text-sm font-semibold text-obsidian">
                                Belum ada booking masuk
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                                Reservasi baru dari halaman detail armada akan otomatis muncul di
                                sini.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[540px] text-left text-sm">
                                <thead className="bg-slate-50 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                                    <tr>
                                        <th className="px-5 py-3">Penyewa</th>
                                        <th className="px-5 py-3">Kendaraan</th>
                                        <th className="px-5 py-3">Total Server</th>
                                        <th className="px-5 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {recentBookings.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="transition-colors hover:bg-alabaster"
                                        >
                                            <td className="px-5 py-3.5 font-semibold text-obsidian">
                                                <Link
                                                    href={`/dashboard/bookings/${item.id}`}
                                                    className="hover:text-amberaccent"
                                                >
                                                    {item.customerName}
                                                </Link>
                                            </td>
                                            <td className="px-5 py-3.5 text-slate-600">
                                                {item.vehicleName}
                                            </td>
                                            <td className="px-5 py-3.5 font-semibold text-obsidian tabular-nums">
                                                {formatRupiah(item.totalPrice)}
                                            </td>
                                            <td className="px-5 py-3.5">
                                                <span
                                                    className={`inline-flex rounded-md border px-2.5 py-0.5 text-[11px] font-bold ${
                                                        BOOKING_STATUS_BADGE[item.status] ??
                                                        "border-slate-200 bg-slate-100 text-slate-700"
                                                    }`}
                                                >
                                                    {item.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )
                ) : (
                    <div className="divide-y divide-slate-100">
                        {fleetPreview.map((v) => (
                            <Link
                                key={v.id}
                                href={`/dashboard/vehicles/${v.id}`}
                                className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-alabaster"
                            >
                                <div className="flex min-w-0 items-center gap-3.5">
                                    <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-obsidian">
                                        <Image
                                            src={v.imageBanner || "/assets/images/cars/avanza.png"}
                                            alt={v.name}
                                            fill
                                            sizes="80px"
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="truncate font-display text-sm font-bold text-obsidian">
                                            {v.name}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {v.seats} Kursi • {v.transmission}
                                        </p>
                                    </div>
                                </div>
                                <div className="shrink-0 text-right">
                                    <p className="font-display text-sm font-extrabold text-amberaccent tabular-nums">
                                        {formatRupiah(v.pricePerDay)}
                                    </p>
                                    <span className="text-[11px] font-semibold text-slate-500">
                                        {v.status}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {/* Right: Fleet Status Distribution (4 cols) */}
            <div className="flex flex-col gap-5 lg:col-span-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <h2 className="font-display text-sm font-bold text-obsidian">
                        Distribusi Status Armada
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                        Berdasarkan {totalVehicles} unit terdaftar di database.
                    </p>

                    <div className="mt-5 space-y-4">
                        {statusBreakdown.map((item) => {
                            const pct =
                                totalVehicles > 0
                                    ? Math.round((item.count / totalVehicles) * 100)
                                    : 0;
                            return (
                                <div key={item.key}>
                                    <div className="mb-1.5 flex items-center justify-between text-xs">
                                        <span className="font-semibold text-slate-700">
                                            {item.label}
                                        </span>
                                        <span className="font-bold text-obsidian tabular-nums">
                                            {item.count} unit ({pct}%)
                                        </span>
                                    </div>
                                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 ${item.barClass}`}
                                            style={{ width: `${pct}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="rounded-2xl border border-slate-800 bg-obsidian p-5 text-white">
                    <h2 className="font-display text-sm font-bold">Aksi Cepat</h2>
                    <div className="mt-4 grid grid-cols-1 gap-2">
                        <Link
                            href="/dashboard/vehicles/create"
                            className="flex min-h-[40px] items-center justify-between rounded-xl bg-amberaccent px-4 text-xs font-bold text-white transition-colors hover:bg-amberhover"
                        >
                            <span>Tambah Armada Baru</span>
                            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <Link
                            href="/dashboard/destinations/create"
                            className="flex min-h-[40px] items-center justify-between rounded-xl border border-slate-700 bg-slate-800/80 px-4 text-xs font-semibold text-white transition-colors hover:border-amberaccent"
                        >
                            <span>Tambah Paket Destinasi</span>
                            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <Link
                            href="/dashboard/settings"
                            className="flex min-h-[40px] items-center justify-between rounded-xl border border-slate-700 bg-slate-800/80 px-4 text-xs font-semibold text-white transition-colors hover:border-amberaccent"
                        >
                            <span>Pengaturan Situs &amp; WhatsApp</span>
                            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
