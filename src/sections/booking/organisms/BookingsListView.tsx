// Files: src/sections/booking/organisms/BookingsListView.tsx

"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiEye } from "react-icons/fi";

import type { BookingResponseDTO, BookingStatus } from "@/modules/booking/domain/dto/BookingDTO";
import { useBookingApi } from "@/modules/booking/presentation/hooks/useBookingApi";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";
import { CustomToast } from "@/shared-ui/components/CustomToast";

const STATUS_BADGE: Record<BookingStatus, string> = {
    PENDING: "bg-amber-100 text-amber-700",
    CONFIRMED: "bg-sky-100 text-sky-700",
    ONGOING: "bg-indigo-100 text-indigo-700",
    COMPLETED: "bg-emerald-100 text-emerald-700",
    CANCELLED: "bg-red-100 text-red-700",
};

const STATUS_OPTIONS: readonly ("ALL" | BookingStatus)[] = [
    "ALL",
    "PENDING",
    "CONFIRMED",
    "ONGOING",
    "COMPLETED",
    "CANCELLED",
];

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(amount);
}

function formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

export function BookingsListView() {
    const api = useBookingApi();
    const apiRef = useRef(api);
    apiRef.current = api;

    const [bookings, setBookings] = useState<ReadonlyArray<BookingResponseDTO>>([]);
    const [statusFilter, setStatusFilter] = useState<"ALL" | BookingStatus>("ALL");
    const [loading, setLoading] = useState(true);

    const loadBookings = useCallback(async (filter: "ALL" | BookingStatus) => {
        setLoading(true);
        try {
            const list = await apiRef.current.findAll(
                filter === "ALL" ? undefined : { status: filter }
            );
            setBookings(list);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal memuat daftar booking";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadBookings(statusFilter);
    }, [loadBookings, statusFilter]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                        Daftar Booking
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">
                        Admin melihat seluruh booking; penyewa hanya melihat booking miliknya.
                    </p>
                </div>

                <select
                    aria-label="Filter status booking"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as "ALL" | BookingStatus)}
                    className="h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 sm:w-48"
                >
                    {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                            {status === "ALL" ? "Semua Status" : status}
                        </option>
                    ))}
                </select>
            </div>

            <Card className="border border-gray-200 p-0">
                {loading ? (
                    <div className="px-6 py-12 text-center text-sm text-gray-500">
                        Memuat data booking...
                    </div>
                ) : bookings.length === 0 ? (
                    <div className="px-6 py-12 text-center text-sm text-gray-500">
                        Belum ada data booking untuk filter ini.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[760px] text-left text-sm">
                            <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-600">
                                <tr>
                                    <th className="px-5 py-3">Kode</th>
                                    <th className="px-5 py-3">Penyewa</th>
                                    <th className="px-5 py-3">Kendaraan</th>
                                    <th className="px-5 py-3">Tanggal</th>
                                    <th className="px-5 py-3">Total</th>
                                    <th className="px-5 py-3">Status</th>
                                    <th className="px-5 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {bookings.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50">
                                        <td className="px-5 py-3.5 font-mono text-xs text-gray-700">
                                            {item.bookingCode}
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <p className="font-medium text-gray-900">
                                                {item.customerName}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {item.customerPhone}
                                            </p>
                                        </td>
                                        <td className="px-5 py-3.5 text-gray-700">
                                            {item.vehicleName ?? item.vehicleId}
                                        </td>
                                        <td className="px-5 py-3.5 text-xs text-gray-600">
                                            {formatDate(item.startDate)} –{" "}
                                            {formatDate(item.endDate)}
                                        </td>
                                        <td className="px-5 py-3.5 font-medium text-gray-900">
                                            {formatRupiah(item.totalPrice)}
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <span
                                                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_BADGE[item.status]}`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right">
                                            <Link href={`/dashboard/bookings/${item.id}`}>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    leftIcon={FiEye}
                                                >
                                                    Detail
                                                </Button>
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>
        </div>
    );
}
