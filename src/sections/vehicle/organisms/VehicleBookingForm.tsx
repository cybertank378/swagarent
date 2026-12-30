// Files: src/sections/vehicle/organisms/VehicleBookingForm.tsx
"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import toast from "react-hot-toast";
import { FiCheck } from "react-icons/fi";

import { sendWhatsAppMessage } from "@/libs/utils/sendWhatsAppMessage";
import type {
    BookingResponseDTO,
    BookingServiceType,
} from "@/modules/booking/domain/dto/BookingDTO";
import { DRIVER_FEE_PER_DAY } from "@/modules/booking/domain/services/BookingPricing";
import { CreateBookingSchema } from "@/modules/booking/infrastructure/validators/booking.validator";
import { useBookingApi } from "@/modules/booking/presentation/hooks/useBookingApi";
import { CustomToast } from "@/shared-ui/components/CustomToast";

interface VehicleBookingFormProps {
    vehicleId: string;
    vehicleSlug: string;
    vehicleName: string;
    pricePerDay: number;
}

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(amount);
}

const INPUT_CLASS =
    "min-h-[44px] w-full rounded-xl border border-slate-200 bg-alabaster px-3 py-2 text-xs font-medium text-obsidian outline-none transition-colors placeholder:text-slate-400 focus:border-obsidian focus:bg-white disabled:cursor-not-allowed disabled:opacity-60";

const LABEL_CLASS = "mb-1 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase";

export function VehicleBookingForm({
    vehicleId,
    vehicleSlug,
    vehicleName,
    pricePerDay,
}: VehicleBookingFormProps) {
    const api = useBookingApi();

    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [serviceType, setServiceType] = useState<BookingServiceType>("SELF_DRIVE");
    const [customerName, setCustomerName] = useState("");
    const [customerPhone, setCustomerPhone] = useState("");
    const [pickupLocation, setPickupLocation] = useState("");
    const [notes, setNotes] = useState("");
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [needsLogin, setNeedsLogin] = useState(false);
    const [createdBooking, setCreatedBooking] = useState<BookingResponseDTO | null>(null);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setNeedsLogin(false);
        setCreatedBooking(null);

        const payload = {
            vehicleId,
            startDate,
            endDate,
            serviceType,
            customerName: customerName.trim(),
            customerPhone: customerPhone.trim(),
            pickupLocation: pickupLocation.trim() || undefined,
            notes: notes.trim() || undefined,
        };

        const parsed = CreateBookingSchema.safeParse(payload);

        if (!parsed.success) {
            const nextErrors: Record<string, string> = {};
            for (const issue of parsed.error.issues) {
                const key = String(issue.path[0] ?? "");
                if (key && !nextErrors[key]) nextErrors[key] = issue.message;
            }
            setErrors(nextErrors);
            return;
        }

        setErrors({});

        try {
            const created = await api.create(payload);
            setCreatedBooking(created);

            toast.custom(() => (
                <CustomToast
                    message={`Booking tersimpan! Kode: ${created.bookingCode}`}
                    type="success"
                />
            ));

            const serviceLabel =
                created.serviceType === "WITH_DRIVER" ? "Dengan Supir" : "Lepas Kunci";

            const waMessage = [
                "Halo Admin Swaga Rent, saya telah membuat reservasi baru:",
                `• Kode Booking: *${created.bookingCode}*`,
                `• Kendaraan: *${vehicleName}*`,
                `• Nama: ${created.customerName}`,
                `• Telepon: ${created.customerPhone}`,
                `• Tanggal: ${startDate} s/d ${endDate} (${created.totalDays} hari)`,
                `• Layanan: ${serviceLabel}`,
                `• Total Tarif (Server): ${formatRupiah(created.totalPrice)}`,
                created.pickupLocation ? `• Lokasi Jemput: ${created.pickupLocation}` : "",
                "",
                "Mohon konfirmasi ketersediaan dan instruksi pembayaran. Terima kasih.",
            ]
                .filter(Boolean)
                .join("\n");

            sendWhatsAppMessage(waMessage);
        } catch (err: unknown) {
            if (typeof err === "object" && err !== null && "status" in err && err.status === 401) {
                setNeedsLogin(true);
            }
            const msg = err instanceof Error ? err.message : "Gagal menyimpan booking";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    const estimatedPerDay = pricePerDay + (serviceType === "WITH_DRIVER" ? DRIVER_FEE_PER_DAY : 0);

    let estimatedDays = 0;
    if (startDate && endDate) {
        const start = new Date(`${startDate}T00:00:00`);
        const end = new Date(`${endDate}T00:00:00`);
        const diffMs = end.getTime() - start.getTime();
        if (Number.isFinite(diffMs) && diffMs >= 0) {
            estimatedDays = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
        }
    }
    const estimatedTotal = estimatedDays > 0 ? estimatedDays * estimatedPerDay : 0;

    return (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            {/* Price Header */}
            <div className="flex items-baseline justify-between border-b border-slate-100 pb-4">
                <div>
                    <span className="block text-xs font-medium text-slate-500">Harga Sewa</span>
                    <span className="font-display text-2xl font-extrabold text-obsidian">
                        {formatRupiah(pricePerDay)}
                    </span>
                </div>
                <span className="text-xs font-semibold text-slate-500">/ hari</span>
            </div>

            {needsLogin && (
                <div
                    role="alert"
                    className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-xs leading-relaxed text-amber-900"
                >
                    Silakan{" "}
                    <Link
                        href={`/login?callbackUrl=/vehicle/${vehicleSlug}`}
                        className="font-bold underline"
                    >
                        masuk terlebih dahulu
                    </Link>{" "}
                    untuk menyimpan reservasi kendaraan.
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                {/* Date Range */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label htmlFor="booking-start-date" className={LABEL_CLASS}>
                            Mulai
                        </label>
                        <input
                            id="booking-start-date"
                            type="date"
                            value={startDate}
                            onChange={(e) => {
                                setStartDate(e.target.value);
                                if (errors.startDate) {
                                    setErrors((prev) => ({ ...prev, startDate: "" }));
                                }
                            }}
                            disabled={api.loading}
                            className={INPUT_CLASS}
                        />
                        {errors.startDate && (
                            <p className="mt-1 text-[11px] font-medium text-red-600">
                                {errors.startDate}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="booking-end-date" className={LABEL_CLASS}>
                            Selesai
                        </label>
                        <input
                            id="booking-end-date"
                            type="date"
                            value={endDate}
                            onChange={(e) => {
                                setEndDate(e.target.value);
                                if (errors.endDate) {
                                    setErrors((prev) => ({ ...prev, endDate: "" }));
                                }
                            }}
                            disabled={api.loading}
                            className={INPUT_CLASS}
                        />
                        {errors.endDate && (
                            <p className="mt-1 text-[11px] font-medium text-red-600">
                                {errors.endDate}
                            </p>
                        )}
                    </div>
                </div>

                {/* Service Type */}
                <div>
                    <label htmlFor="booking-service-type" className={LABEL_CLASS}>
                        Tipe Layanan
                    </label>
                    <select
                        id="booking-service-type"
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value as BookingServiceType)}
                        disabled={api.loading}
                        className={`${INPUT_CLASS} font-semibold`}
                    >
                        <option value="SELF_DRIVE">Lepas Kunci (Self-Drive)</option>
                        <option value="WITH_DRIVER">
                            Dengan Supir (+{formatRupiah(DRIVER_FEE_PER_DAY)} / hari)
                        </option>
                    </select>
                </div>

                {/* Customer Info (Required by Booking Module) */}
                <div>
                    <label htmlFor="booking-name" className={LABEL_CLASS}>
                        Nama Pemesan
                    </label>
                    <input
                        id="booking-name"
                        type="text"
                        placeholder="Nama lengkap sesuai KTP"
                        value={customerName}
                        onChange={(e) => {
                            setCustomerName(e.target.value);
                            if (errors.customerName) {
                                setErrors((prev) => ({ ...prev, customerName: "" }));
                            }
                        }}
                        disabled={api.loading}
                        className={INPUT_CLASS}
                    />
                    {errors.customerName && (
                        <p className="mt-1 text-[11px] font-medium text-red-600">
                            {errors.customerName}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    <div>
                        <label htmlFor="booking-phone" className={LABEL_CLASS}>
                            No. WhatsApp
                        </label>
                        <input
                            id="booking-phone"
                            type="tel"
                            placeholder="08xxxxxxxxxx"
                            value={customerPhone}
                            onChange={(e) => {
                                setCustomerPhone(e.target.value);
                                if (errors.customerPhone) {
                                    setErrors((prev) => ({ ...prev, customerPhone: "" }));
                                }
                            }}
                            disabled={api.loading}
                            className={INPUT_CLASS}
                        />
                        {errors.customerPhone && (
                            <p className="mt-1 text-[11px] font-medium text-red-600">
                                {errors.customerPhone}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="booking-pickup" className={LABEL_CLASS}>
                            Lokasi Jemput (Opsional)
                        </label>
                        <input
                            id="booking-pickup"
                            type="text"
                            placeholder="Contoh: Bandara CGK / Stasiun"
                            value={pickupLocation}
                            onChange={(e) => setPickupLocation(e.target.value)}
                            disabled={api.loading}
                            className={INPUT_CLASS}
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="booking-notes" className={LABEL_CLASS}>
                        Catatan (Opsional)
                    </label>
                    <textarea
                        id="booking-notes"
                        rows={2}
                        placeholder="Jam penjemputan atau permintaan khusus"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        disabled={api.loading}
                        className="w-full rounded-xl border border-slate-200 bg-alabaster px-3 py-2 text-xs font-medium text-obsidian outline-none transition-colors placeholder:text-slate-400 focus:border-obsidian focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                    />
                </div>

                {/* Live Server Price Estimator Box (right above submit CTA, matching preview) */}
                <div className="space-y-2 rounded-xl border border-slate-200 bg-alabaster p-4 text-xs">
                    <div className="flex justify-between text-slate-600">
                        <span>
                            {estimatedDays > 0
                                ? `Durasi (${estimatedDays} hari)`
                                : "Tarif per hari"}
                        </span>
                        <span className="font-semibold text-obsidian">
                            {formatRupiah(estimatedDays > 0 ? estimatedTotal : estimatedPerDay)}
                        </span>
                    </div>
                    <div className="flex justify-between border-t border-slate-200 pt-2">
                        <span className="font-medium text-slate-600">Estimasi Server Total</span>
                        <span className="font-display text-sm font-extrabold text-amberaccent">
                            {estimatedDays > 0 ? formatRupiah(estimatedTotal) : "—"}
                        </span>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={api.loading}
                    className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-amberaccent py-3 font-display text-sm font-bold text-white shadow-sm transition-colors hover:bg-amberhover disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {api.loading ? "Menyimpan Reservasi..." : "Simpan Booking & Konfirmasi WA"}
                </button>
            </form>

            {createdBooking && (
                <div className="space-y-1.5 rounded-xl border border-slate-800 bg-obsidian p-4 text-xs text-white">
                    <div className="flex items-center gap-2 font-bold text-amberaccent">
                        <FiCheck className="h-4 w-4" aria-hidden="true" />
                        Booking Tersimpan
                    </div>
                    <p className="leading-relaxed text-slate-300">
                        Kode Booking:{" "}
                        <strong className="font-mono text-white">
                            {createdBooking.bookingCode}
                        </strong>
                        . Total tarif server:{" "}
                        <strong className="text-white">
                            {formatRupiah(createdBooking.totalPrice)}
                        </strong>
                        .
                    </p>
                </div>
            )}

            <p className="text-center text-[11px] text-slate-500">
                Total final dihitung ulang di server untuk mencegah manipulasi harga.
            </p>
        </div>
    );
}
