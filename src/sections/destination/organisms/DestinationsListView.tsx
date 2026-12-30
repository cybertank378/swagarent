// Files: src/sections/destination/organisms/DestinationsListView.tsx

"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiEdit2, FiEye, FiPlus, FiTrash2 } from "react-icons/fi";

import type { DestinationResponseDTO } from "@/modules/destination/domain/dto/DestinationDTO";
import { useDestinationApi } from "@/modules/destination/presentation/hooks/useDestinationApi";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";
import { CustomToast } from "@/shared-ui/components/CustomToast";

export function DestinationsListView() {
    const api = useDestinationApi();
    const apiRef = useRef(api);
    apiRef.current = api;

    const [items, setItems] = useState<ReadonlyArray<DestinationResponseDTO>>([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const load = useCallback(async () => {
        try {
            const list = await apiRef.current.findAll();
            setItems(list);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal memuat destinasi";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void load();
    }, [load]);

    const handleDelete = async (item: DestinationResponseDTO) => {
        if (!window.confirm(`Hapus paket destinasi "${item.title}"?`)) return;

        setDeletingId(item.id);
        try {
            await api.remove(item.id);
            toast.custom(() => <CustomToast message="Destinasi berhasil dihapus" />);
            await load();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menghapus destinasi";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                        Destinasi Wisata
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">
                        Kelola paket destinasi yang tampil di halaman publik `/destination`.
                    </p>
                </div>

                <Link href="/dashboard/destinations/create">
                    <Button leftIcon={FiPlus}>Tambah Destinasi</Button>
                </Link>
            </div>

            <Card className="border border-gray-200 p-0">
                {loading ? (
                    <div className="px-6 py-12 text-center text-sm text-gray-500">
                        Memuat daftar destinasi...
                    </div>
                ) : items.length === 0 ? (
                    <div className="px-6 py-12 text-center text-sm text-gray-500">
                        Belum ada data destinasi. Halaman publik menampilkan fallback default.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[640px] text-left text-sm">
                            <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-600">
                                <tr>
                                    <th className="px-5 py-3">Paket</th>
                                    <th className="px-5 py-3">Tujuan</th>
                                    <th className="px-5 py-3">Urutan</th>
                                    <th className="px-5 py-3">Status</th>
                                    <th className="px-5 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {items.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50">
                                        <td className="px-5 py-3.5 font-medium text-gray-900">
                                            {item.title}
                                        </td>
                                        <td className="px-5 py-3.5 text-gray-600">
                                            {item.highlights.join(", ")}
                                        </td>
                                        <td className="px-5 py-3.5 text-gray-600">
                                            {item.sortOrder}
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <span
                                                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                    item.isActive
                                                        ? "bg-emerald-100 text-emerald-700"
                                                        : "bg-gray-100 text-gray-600"
                                                }`}
                                            >
                                                {item.isActive ? "Aktif" : "Nonaktif"}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right">
                                            <div className="inline-flex items-center gap-1.5">
                                                <Link href={`/dashboard/destinations/${item.id}`}>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        color="secondary"
                                                        iconOnly
                                                        aria-label={`Detail ${item.title}`}
                                                        leftIcon={FiEye}
                                                    />
                                                </Link>
                                                <Link
                                                    href={`/dashboard/destinations/${item.id}/edit`}
                                                >
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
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
                                                    aria-label={`Hapus ${item.title}`}
                                                    leftIcon={FiTrash2}
                                                    loading={deletingId === item.id}
                                                    onClick={() => handleDelete(item)}
                                                />
                                            </div>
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
