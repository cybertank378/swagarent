// Files: src/sections/vehicle/organisms/DashboardVehicleTable.tsx

"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiEdit2, FiEye, FiPlus, FiSearch, FiStar, FiTrash2 } from "react-icons/fi";

import { VehicleStatus } from "@/libs/enums";
import type { VehicleResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import { useVehicleApi } from "@/modules/vehicle/presentation/hooks/useVehicleApi";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";
import { CustomToast } from "@/shared-ui/components/CustomToast";
import TextField from "@/shared-ui/components/TextField";

const STATUS_BADGE_MAP: Record<VehicleStatus, { label: string; className: string }> = {
    [VehicleStatus.AVAILABLE]: {
        label: "Tersedia",
        className: "bg-emerald-100 text-emerald-700",
    },
    [VehicleStatus.RENTED]: {
        label: "Disewa",
        className: "bg-amber-100 text-amber-700",
    },
    [VehicleStatus.MAINTENANCE]: {
        label: "Perawatan",
        className: "bg-sky-100 text-sky-700",
    },
    [VehicleStatus.INACTIVE]: {
        label: "Nonaktif",
        className: "bg-gray-100 text-gray-700",
    },
};

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(amount);
}

export function DashboardVehicleTable() {
    const api = useVehicleApi();
    const apiRef = useRef(api);
    apiRef.current = api;

    const [vehicles, setVehicles] = useState<ReadonlyArray<VehicleResponseDTO>>([]);
    const [initialLoading, setInitialLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<"ALL" | VehicleStatus>("ALL");
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const fetchVehicles = useCallback(async () => {
        try {
            const list = await apiRef.current.findAll();
            setVehicles(list);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal memuat daftar armada";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        } finally {
            setInitialLoading(false);
        }
    }, []);

    useEffect(() => {
        void fetchVehicles();
    }, [fetchVehicles]);

    const filteredVehicles = useMemo(() => {
        const keyword = searchQuery.trim().toLowerCase();

        return vehicles.filter((vehicle) => {
            const matchesStatus = statusFilter === "ALL" || vehicle.status === statusFilter;
            const matchesKeyword =
                !keyword ||
                vehicle.name.toLowerCase().includes(keyword) ||
                vehicle.location.toLowerCase().includes(keyword) ||
                vehicle.subtitle.toLowerCase().includes(keyword);

            return matchesStatus && matchesKeyword;
        });
    }, [vehicles, searchQuery, statusFilter]);

    const handleDelete = async (vehicle: VehicleResponseDTO) => {
        const confirmed = window.confirm(`Hapus armada "${vehicle.name}" secara permanen?`);
        if (!confirmed) return;

        setDeletingId(vehicle.id);
        try {
            await api.deleteVehicle({ id: vehicle.id });
            toast.custom(() => <CustomToast message="Armada berhasil dihapus" />);
            await fetchVehicles();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menghapus armada";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        } finally {
            setDeletingId(null);
        }
    };

    const handleToggleFeatured = async (vehicle: VehicleResponseDTO) => {
        try {
            await api.updateFeatured({ id: vehicle.id, isFeatured: !vehicle.isFeatured });
            toast.custom(() => (
                <CustomToast
                    message={
                        !vehicle.isFeatured
                            ? "Armada ditandai sebagai unggulan"
                            : "Armada dihapus dari unggulan"
                    }
                />
            ));
            await fetchVehicles();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal memperbarui status unggulan";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                        Armada Kendaraan
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">
                        Kelola unit armada, status ketersediaan, banner, galeri, dan informasi sewa.
                    </p>
                </div>

                <Link href="/dashboard/vehicles/create">
                    <Button leftIcon={FiPlus}>Tambah Kendaraan</Button>
                </Link>
            </div>

            <Card className="border border-gray-200 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="flex-1">
                        <TextField
                            id="dashboard-vehicle-search"
                            placeholder="Cari nama kendaraan, subtitle, atau lokasi..."
                            leftIcon={FiSearch}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <select
                        aria-label="Filter status armada"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as "ALL" | VehicleStatus)}
                        className="h-11 rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 sm:w-48"
                    >
                        <option value="ALL">Semua Status</option>
                        {Object.values(VehicleStatus).map((status) => (
                            <option key={status} value={status}>
                                {STATUS_BADGE_MAP[status].label}
                            </option>
                        ))}
                    </select>
                </div>
            </Card>

            <Card className="border border-gray-200 p-0">
                {initialLoading ? (
                    <div className="px-6 py-12 text-center text-sm text-gray-500">
                        Memuat data armada...
                    </div>
                ) : filteredVehicles.length === 0 ? (
                    <div className="px-6 py-12 text-center text-sm text-gray-500">
                        Tidak ada kendaraan yang sesuai dengan filter.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[780px] text-left text-sm">
                            <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-600">
                                <tr>
                                    <th className="px-5 py-3">Armada</th>
                                    <th className="px-5 py-3">Lokasi</th>
                                    <th className="px-5 py-3">Tarif / Hari</th>
                                    <th className="px-5 py-3">Status</th>
                                    <th className="px-5 py-3 text-center">Unggulan</th>
                                    <th className="px-5 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {filteredVehicles.map((vehicle) => {
                                    const badge = STATUS_BADGE_MAP[vehicle.status] ?? {
                                        label: vehicle.status,
                                        className: "bg-gray-100 text-gray-700",
                                    };

                                    return (
                                        <tr key={vehicle.id} className="hover:bg-gray-50">
                                            <td className="px-5 py-3.5">
                                                <div className="min-w-0">
                                                    <p className="truncate font-medium text-gray-900">
                                                        {vehicle.name}
                                                    </p>
                                                    <p className="truncate text-xs text-gray-500">
                                                        {vehicle.type} · {vehicle.transmission} ·{" "}
                                                        {vehicle.seats} kursi
                                                    </p>
                                                </div>
                                            </td>
                                            <td className="px-5 py-3.5 text-gray-600">
                                                {vehicle.location}
                                            </td>
                                            <td className="px-5 py-3.5 font-medium text-gray-900">
                                                {formatRupiah(vehicle.pricePerDay)}
                                            </td>
                                            <td className="px-5 py-3.5">
                                                <span
                                                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${badge.className}`}
                                                >
                                                    {badge.label}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3.5 text-center">
                                                <button
                                                    type="button"
                                                    onClick={() => handleToggleFeatured(vehicle)}
                                                    aria-label={
                                                        vehicle.isFeatured
                                                            ? "Hapus dari unggulan"
                                                            : "Tandai unggulan"
                                                    }
                                                    disabled={api.loading}
                                                    className={`inline-flex rounded-lg p-1.5 transition-colors ${
                                                        vehicle.isFeatured
                                                            ? "bg-amber-100 text-amber-600 hover:bg-amber-200"
                                                            : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                                                    }`}
                                                >
                                                    <FiStar size={16} />
                                                </button>
                                            </td>
                                            <td className="px-5 py-3.5 text-right">
                                                <div className="inline-flex items-center gap-1.5">
                                                    <Link
                                                        href={`/dashboard/vehicles/${vehicle.id}`}
                                                    >
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            color="secondary"
                                                            iconOnly
                                                            aria-label={`Detail ${vehicle.name}`}
                                                            leftIcon={FiEye}
                                                        />
                                                    </Link>
                                                    <Link
                                                        href={`/dashboard/vehicles/${vehicle.id}/edit`}
                                                    >
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            color="primary"
                                                            leftIcon={FiEdit2}
                                                        >
                                                            Edit
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        color="error"
                                                        iconOnly
                                                        aria-label={`Hapus ${vehicle.name}`}
                                                        leftIcon={FiTrash2}
                                                        loading={deletingId === vehicle.id}
                                                        onClick={() => handleDelete(vehicle)}
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>
        </div>
    );
}
