// Files: src/sections/vehicle/organisms/DashboardVehicleDetail.tsx

import Link from "next/link";
import { FiArrowLeft, FiEdit2 } from "react-icons/fi";

import type { VehicleDetailResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";

interface DashboardVehicleDetailProps {
    detail: VehicleDetailResponseDTO;
}

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(amount);
}

export function DashboardVehicleDetail({ detail }: DashboardVehicleDetailProps) {
    const { vehicle, galleries, faqs, terms, excluded } = detail;

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                        {vehicle.name}
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">{vehicle.subtitle}</p>
                </div>

                <div className="flex items-center gap-2">
                    <Link href="/dashboard/vehicles">
                        <Button
                            variant="outline"
                            color="secondary"
                            size="sm"
                            leftIcon={FiArrowLeft}
                        >
                            Kembali
                        </Button>
                    </Link>
                    <Link href={`/dashboard/vehicles/${vehicle.id}/edit`}>
                        <Button size="sm" leftIcon={FiEdit2}>
                            Edit Armada
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="border border-gray-200 lg:col-span-2">
                    <h2 className="text-base font-semibold text-gray-900">Ringkasan Kendaraan</h2>
                    <p className="mt-2 text-sm text-gray-700">{vehicle.overview}</p>

                    <div className="mt-5 grid grid-cols-2 gap-4 border-t border-gray-200 pt-4 text-sm sm:grid-cols-3">
                        <div>
                            <p className="text-xs text-gray-500">Tipe</p>
                            <p className="font-medium text-gray-900">{vehicle.type}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Bahan Bakar</p>
                            <p className="font-medium text-gray-900">{vehicle.fuel}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Transmisi</p>
                            <p className="font-medium text-gray-900">{vehicle.transmission}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Kursi</p>
                            <p className="font-medium text-gray-900">{vehicle.seats} Kursi</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Lokasi</p>
                            <p className="font-medium text-gray-900">{vehicle.location}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Tarif / Hari</p>
                            <p className="font-semibold text-indigo-700">
                                {formatRupiah(vehicle.pricePerDay)}
                            </p>
                        </div>
                    </div>
                </Card>

                <Card className="border border-gray-200">
                    <h2 className="text-base font-semibold text-gray-900">Status & Galeri</h2>
                    <div className="mt-3 space-y-2 text-sm">
                        <p>
                            <span className="text-gray-500">Status:</span>{" "}
                            <strong className="text-gray-900">{vehicle.status}</strong>
                        </p>
                        <p>
                            <span className="text-gray-500">Aktif:</span>{" "}
                            <strong className="text-gray-900">
                                {vehicle.isActive ? "Ya" : "Tidak"}
                            </strong>
                        </p>
                        <p>
                            <span className="text-gray-500">Unggulan:</span>{" "}
                            <strong className="text-gray-900">
                                {vehicle.isFeatured ? "Ya" : "Tidak"}
                            </strong>
                        </p>
                        <p>
                            <span className="text-gray-500">Jumlah Foto Galeri:</span>{" "}
                            <strong className="text-gray-900">{galleries.length}</strong>
                        </p>
                    </div>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="border border-gray-200">
                    <h2 className="text-sm font-semibold text-gray-900">FAQ ({faqs.length})</h2>
                    {faqs.length === 0 ? (
                        <p className="mt-2 text-xs text-gray-500">Belum ada FAQ.</p>
                    ) : (
                        <ul className="mt-3 space-y-2 text-xs">
                            {faqs.map((faq) => (
                                <li key={faq.id}>
                                    <p className="font-semibold text-gray-900">{faq.question}</p>
                                    <p className="text-gray-600">{faq.answer}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>

                <Card className="border border-gray-200">
                    <h2 className="text-sm font-semibold text-gray-900">
                        Syarat & Ketentuan ({terms.length})
                    </h2>
                    {terms.length === 0 ? (
                        <p className="mt-2 text-xs text-gray-500">Belum ada syarat.</p>
                    ) : (
                        <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-gray-700">
                            {terms.map((term) => (
                                <li key={term.id}>{term.content}</li>
                            ))}
                        </ul>
                    )}
                </Card>

                <Card className="border border-gray-200">
                    <h2 className="text-sm font-semibold text-gray-900">
                        Tidak Termasuk ({excluded.length})
                    </h2>
                    {excluded.length === 0 ? (
                        <p className="mt-2 text-xs text-gray-500">Belum ada item excluded.</p>
                    ) : (
                        <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-gray-700">
                            {excluded.map((item) => (
                                <li key={item.id}>{item.content}</li>
                            ))}
                        </ul>
                    )}
                </Card>
            </div>
        </div>
    );
}
