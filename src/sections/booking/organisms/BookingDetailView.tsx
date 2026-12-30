// Files: src/sections/booking/organisms/BookingDetailView.tsx

"use client";

import Link from "next/link";
import { type ChangeEvent, useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiArrowLeft, FiUpload } from "react-icons/fi";

import type { BookingResponseDTO, BookingStatus } from "@/modules/booking/domain/dto/BookingDTO";
import { useBookingApi } from "@/modules/booking/presentation/hooks/useBookingApi";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";
import { CustomToast } from "@/shared-ui/components/CustomToast";
import FormControl from "@/shared-ui/components/Form/FormControl";
import FormLabel from "@/shared-ui/components/Form/FormLabel";
import TextField from "@/shared-ui/components/TextField";

interface BookingDetailViewProps {
    bookingId: string;
    isAdmin: boolean;
}

const ALL_STATUSES: readonly BookingStatus[] = [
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
        month: "long",
        year: "numeric",
    });
}

export function BookingDetailView({ bookingId, isAdmin }: BookingDetailViewProps) {
    const api = useBookingApi();
    const apiRef = useRef(api);
    apiRef.current = api;

    const [booking, setBooking] = useState<BookingResponseDTO | null>(null);
    const [loading, setLoading] = useState(true);
    const [method, setMethod] = useState("TRANSFER");
    const [referenceNo, setReferenceNo] = useState("");

    const loadBooking = useCallback(async () => {
        try {
            const data = await apiRef.current.findById(bookingId);
            setBooking(data);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal memuat detail booking";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        } finally {
            setLoading(false);
        }
    }, [bookingId]);

    useEffect(() => {
        void loadBooking();
    }, [loadBooking]);

    const handleStatusChange = async (nextStatus: BookingStatus) => {
        try {
            const updated = await api.updateStatus(bookingId, nextStatus);
            setBooking(updated);
            toast.custom(() => <CustomToast message={`Status diubah ke ${nextStatus}`} />);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal mengubah status";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    const handleProofUpload = async (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;

        try {
            await api.uploadPaymentProof({
                bookingId,
                file,
                method,
                referenceNo: referenceNo.trim() || undefined,
            });
            setReferenceNo("");
            toast.custom(() => <CustomToast message="Bukti pembayaran berhasil diunggah" />);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal mengunggah bukti pembayaran";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    if (loading) {
        return <div className="py-12 text-center text-sm text-gray-500">Memuat invoice...</div>;
    }

    if (!booking) {
        return (
            <div className="space-y-4 py-12 text-center">
                <p className="text-sm text-gray-600">Booking tidak ditemukan.</p>
                <Link href="/dashboard/bookings">
                    <Button variant="outline">Kembali ke Daftar Booking</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                        Invoice #{booking.bookingCode}
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">
                        Status saat ini: <strong>{booking.status}</strong>
                    </p>
                </div>

                <Link href="/dashboard/bookings">
                    <Button variant="outline" color="secondary" size="sm" leftIcon={FiArrowLeft}>
                        Kembali
                    </Button>
                </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="space-y-4 border border-gray-200 lg:col-span-2">
                    <h2 className="text-base font-semibold text-gray-900">Rincian Sewa</h2>
                    <div className="grid gap-4 text-sm sm:grid-cols-2">
                        <div>
                            <p className="text-xs text-gray-500">Penyewa</p>
                            <p className="font-medium text-gray-900">{booking.customerName}</p>
                            <p className="text-xs text-gray-600">{booking.customerPhone}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Kendaraan</p>
                            <p className="font-medium text-gray-900">
                                {booking.vehicleName ?? booking.vehicleId}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Tanggal Sewa</p>
                            <p className="font-medium text-gray-900">
                                {formatDate(booking.startDate)} – {formatDate(booking.endDate)}
                            </p>
                            <p className="text-xs text-gray-500">{booking.totalDays} hari</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Layanan</p>
                            <p className="font-medium text-gray-900">
                                {booking.serviceType === "WITH_DRIVER"
                                    ? "Dengan Supir"
                                    : "Lepas Kunci"}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-1 border-t border-gray-200 pt-4 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Tarif Kendaraan / hari</span>
                            <span>{formatRupiah(booking.pricePerDay)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Biaya Supir / hari</span>
                            <span>{formatRupiah(booking.driverFeePerDay)}</span>
                        </div>
                        <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-bold text-gray-900">
                            <span>Total Tagihan</span>
                            <span>{formatRupiah(booking.totalPrice)}</span>
                        </div>
                    </div>
                </Card>

                <div className="space-y-6">
                    {isAdmin && (
                        <Card className="space-y-3 border border-gray-200">
                            <h2 className="text-sm font-semibold text-gray-900">
                                Kontrol Status (Admin)
                            </h2>
                            <FormControl>
                                <FormLabel htmlFor="booking-status-select">
                                    Status Booking
                                </FormLabel>
                                <select
                                    id="booking-status-select"
                                    value={booking.status}
                                    disabled={api.loading}
                                    onChange={(e) =>
                                        void handleStatusChange(e.target.value as BookingStatus)
                                    }
                                    className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                                >
                                    {ALL_STATUSES.map((status) => (
                                        <option key={status} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>
                            </FormControl>
                        </Card>
                    )}

                    <Card className="space-y-3 border border-gray-200">
                        <h2 className="text-sm font-semibold text-gray-900">
                            Unggah Bukti Pembayaran
                        </h2>
                        <FormControl>
                            <FormLabel htmlFor="payment-method">Metode Pembayaran</FormLabel>
                            <select
                                id="payment-method"
                                value={method}
                                onChange={(e) => setMethod(e.target.value)}
                                className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800"
                            >
                                <option value="TRANSFER">Transfer Bank</option>
                                <option value="QRIS">QRIS</option>
                                <option value="CASH">Tunai</option>
                            </select>
                        </FormControl>
                        <TextField
                            id="payment-ref"
                            label="Nomor Referensi (Opsional)"
                            placeholder="Contoh: TRX-123456"
                            value={referenceNo}
                            onChange={(e) => setReferenceNo(e.target.value)}
                        />
                        <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
                            <FiUpload size={16} />
                            <span>{api.loading ? "Mengunggah..." : "Pilih Bukti Bayar"}</span>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                disabled={api.loading}
                                onChange={handleProofUpload}
                                className="sr-only"
                            />
                        </label>
                    </Card>
                </div>
            </div>
        </div>
    );
}
