// Files: src/sections/users/organisms/UserDetailView.tsx

"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiArrowLeft, FiExternalLink } from "react-icons/fi";

import type { AdminUserDetail } from "@/modules/users/domain/dto/UsersResponseDTO";
import { useUsersApi } from "@/modules/users/presentation/hooks/useUsersApi";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";
import { CustomToast } from "@/shared-ui/components/CustomToast";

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

export function UserDetailView() {
    const params = useParams<{ id: string }>();
    const api = useUsersApi();
    const apiRef = useRef(api);
    apiRef.current = api;

    const [detail, setDetail] = useState<AdminUserDetail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const data = await apiRef.current.findById(params.id);
                setDetail(data);
            } catch (err: unknown) {
                const msg = err instanceof Error ? err.message : "Pengguna tidak ditemukan";
                toast.custom(() => <CustomToast message={msg} type="error" />);
            } finally {
                setLoading(false);
            }
        };
        void load();
    }, [params.id]);

    if (loading) {
        return <div className="py-12 text-center text-sm text-gray-500">Memuat profil...</div>;
    }

    if (!detail) {
        return (
            <div className="space-y-4 py-12 text-center">
                <p className="text-sm text-gray-600">Data pengguna tidak ditemukan.</p>
                <Link href="/dashboard/users">
                    <Button variant="outline">Kembali ke Daftar Pengguna</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                        {detail.name}
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">
                        {detail.email} · Peran: <strong>{detail.role}</strong> ·{" "}
                        {detail.isActive ? "Aktif" : "Nonaktif"}
                    </p>
                </div>

                <Link href="/dashboard/users">
                    <Button variant="outline" color="secondary" size="sm" leftIcon={FiArrowLeft}>
                        Kembali
                    </Button>
                </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="space-y-3 border border-gray-200">
                    <h2 className="text-base font-semibold text-gray-900">Profil Penyewa (KYC)</h2>
                    {!detail.customerProfile ? (
                        <p className="text-sm text-gray-500">
                            Pengguna belum melengkapi profil penyewa.
                        </p>
                    ) : (
                        <div className="space-y-2 text-sm">
                            <p>
                                <span className="text-gray-500">Jenis Identitas:</span>{" "}
                                <strong className="text-gray-900">
                                    {detail.customerProfile.identityType ?? "-"}
                                </strong>
                            </p>
                            <p>
                                <span className="text-gray-500">Nomor Identitas:</span>{" "}
                                <strong className="text-gray-900">
                                    {detail.customerProfile.identityNumber ?? "-"}
                                </strong>
                            </p>
                            <p>
                                <span className="text-gray-500">Telepon:</span>{" "}
                                <strong className="text-gray-900">
                                    {detail.customerProfile.phoneNumber ?? "-"}
                                </strong>
                            </p>
                            <p>
                                <span className="text-gray-500">Kontak Darurat:</span>{" "}
                                <strong className="text-gray-900">
                                    {detail.customerProfile.emergencyContact ?? "-"}
                                </strong>
                            </p>
                            <p>
                                <span className="text-gray-500">Penjamin:</span>{" "}
                                <strong className="text-gray-900">
                                    {detail.customerProfile.guarantor ?? "-"}
                                </strong>
                            </p>

                            {detail.customerProfile.documentEndpoint && (
                                <a
                                    href={detail.customerProfile.documentEndpoint}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                                >
                                    <span>Lihat Dokumen KTP/SIM</span>
                                    <FiExternalLink size={14} />
                                </a>
                            )}
                        </div>
                    )}
                </Card>

                <Card className="border border-gray-200 p-0 lg:col-span-2">
                    <div className="border-b border-gray-200 px-6 py-4">
                        <h2 className="text-base font-semibold text-gray-900">
                            Riwayat Booking ({detail.bookings.length})
                        </h2>
                    </div>

                    {detail.bookings.length === 0 ? (
                        <div className="px-6 py-10 text-center text-sm text-gray-500">
                            Pengguna ini belum memiliki riwayat booking.
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[540px] text-left text-sm">
                                <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-600">
                                    <tr>
                                        <th className="px-5 py-3">Kode</th>
                                        <th className="px-5 py-3">Kendaraan</th>
                                        <th className="px-5 py-3">Tanggal</th>
                                        <th className="px-5 py-3">Total</th>
                                        <th className="px-5 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {detail.bookings.map((booking) => (
                                        <tr key={booking.id} className="hover:bg-gray-50">
                                            <td className="px-5 py-3 font-mono text-xs text-gray-700">
                                                <Link
                                                    href={`/dashboard/bookings/${booking.id}`}
                                                    className="text-indigo-600 hover:underline"
                                                >
                                                    {booking.bookingCode}
                                                </Link>
                                            </td>
                                            <td className="px-5 py-3 text-gray-900">
                                                {booking.vehicleName}
                                            </td>
                                            <td className="px-5 py-3 text-xs text-gray-600">
                                                {formatDate(booking.startDate)} –{" "}
                                                {formatDate(booking.endDate)}
                                            </td>
                                            <td className="px-5 py-3 font-medium text-gray-900">
                                                {formatRupiah(booking.totalPrice)}
                                            </td>
                                            <td className="px-5 py-3">
                                                <span className="inline-flex rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                                                    {booking.status}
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
        </div>
    );
}
