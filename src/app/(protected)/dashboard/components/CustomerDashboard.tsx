// Files: src/app/(protected)/dashboard/components/CustomerDashboard.tsx

import Link from "next/link";
import { FiCalendar, FiCheckCircle, FiShield } from "react-icons/fi";

import { BookingRepository } from "@/modules/booking/infrastructure/repo/BookingRepository";
import { ProfileRepository } from "@/modules/profile/infrastructure/repo/ProfileRepository";
import type { AuthUser } from "@/security/AuthContext";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";

interface CustomerDashboardProps {
    user: AuthUser;
}

interface ActiveBookingRow {
    id: string;
    vehicleName: string;
    startDate: Date;
    endDate: Date;
    totalPrice: number;
    status: string;
}

async function getCustomerOverview(userId: string): Promise<{
    hasProfile: boolean;
    hasIdentityDoc: boolean;
    activeBookings: ActiveBookingRow[];
}> {
    try {
        const profileRepo = new ProfileRepository();
        const bookingRepo = new BookingRepository();

        const [profile, activeBookings] = await Promise.all([
            profileRepo.findByUserId(userId),
            bookingRepo.getCustomerActiveBookings(userId),
        ]);

        return {
            hasProfile: Boolean(profile?.identityNumber),
            hasIdentityDoc: Boolean(profile?.hasDocument),
            activeBookings,
        };
    } catch {
        return {
            hasProfile: false,
            hasIdentityDoc: false,
            activeBookings: [],
        };
    }
}

function formatDate(date: Date): string {
    return date.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(amount);
}

export async function CustomerDashboard({ user }: CustomerDashboardProps) {
    const overview = await getCustomerOverview(user.sub);
    const isVerified = overview.hasProfile && overview.hasIdentityDoc;

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                        Halo, {user.email}
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">
                        Pantau status verifikasi identitas dan jadwal sewa kendaraan Anda.
                    </p>
                </div>

                <Link href="/vehicle">
                    <Button size="sm">Cari Kendaraan</Button>
                </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <Card className="border border-gray-200 p-5">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-gray-600">
                                Status Verifikasi Profil
                            </p>
                            <p className="mt-2 text-xl font-bold text-gray-900">
                                {isVerified ? "Terverifikasi" : "Belum Lengkap"}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                {isVerified
                                    ? "Identitas & dokumen KTP/SIM sudah tersimpan."
                                    : "Lengkapi data identitas dan unggah KTP/SIM untuk sewa lepas kunci."}
                            </p>
                        </div>
                        <div
                            className={`rounded-xl p-2.5 ${
                                isVerified
                                    ? "bg-emerald-100 text-emerald-600"
                                    : "bg-amber-100 text-amber-600"
                            }`}
                        >
                            {isVerified ? <FiCheckCircle size={20} /> : <FiShield size={20} />}
                        </div>
                    </div>
                </Card>

                <Card className="border border-gray-200 p-5">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Booking Aktif</p>
                            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                                {overview.activeBookings.length}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                Reservasi berjalan atau menunggu konfirmasi.
                            </p>
                        </div>
                        <div className="rounded-xl bg-indigo-100 p-2.5 text-indigo-600">
                            <FiCalendar size={20} />
                        </div>
                    </div>
                </Card>
            </div>

            <Card className="border border-gray-200 p-0">
                <div className="border-b border-gray-200 px-6 py-4">
                    <h2 className="text-base font-semibold text-gray-900">Daftar Booking Aktif</h2>
                </div>

                {overview.activeBookings.length === 0 ? (
                    <div className="px-6 py-10 text-center text-sm text-gray-500">
                        Anda belum memiliki booking aktif saat ini.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[540px] text-left text-sm">
                            <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-600">
                                <tr>
                                    <th className="px-6 py-3">Kendaraan</th>
                                    <th className="px-6 py-3">Tanggal Sewa</th>
                                    <th className="px-6 py-3">Total</th>
                                    <th className="px-6 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {overview.activeBookings.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-3 font-medium text-gray-900">
                                            {item.vehicleName}
                                        </td>
                                        <td className="px-6 py-3 text-gray-600">
                                            {formatDate(item.startDate)} –{" "}
                                            {formatDate(item.endDate)}
                                        </td>
                                        <td className="px-6 py-3 font-medium text-gray-900">
                                            {formatRupiah(item.totalPrice)}
                                        </td>
                                        <td className="px-6 py-3">
                                            <span className="inline-flex rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                                                {item.status}
                                            </span>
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
