// Files: src/sections/destination/organisms/DestinationDetailView.tsx

"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiArrowLeft, FiEdit2 } from "react-icons/fi";

import type { DestinationResponseDTO } from "@/modules/destination/domain/dto/DestinationDTO";
import { useDestinationApi } from "@/modules/destination/presentation/hooks/useDestinationApi";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";
import { CustomToast } from "@/shared-ui/components/CustomToast";

export function DestinationDetailView() {
    const params = useParams<{ id: string }>();
    const api = useDestinationApi();
    const apiRef = useRef(api);
    apiRef.current = api;

    const [item, setItem] = useState<DestinationResponseDTO | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const data = await apiRef.current.findById(params.id);
                setItem(data);
            } catch (err: unknown) {
                const msg = err instanceof Error ? err.message : "Destinasi tidak ditemukan";
                toast.custom(() => <CustomToast message={msg} type="error" />);
            } finally {
                setLoading(false);
            }
        };
        void load();
    }, [params.id]);

    if (loading) {
        return <div className="py-12 text-center text-sm text-gray-500">Memuat destinasi...</div>;
    }

    if (!item) {
        return (
            <div className="space-y-4 py-12 text-center">
                <p className="text-sm text-gray-600">Paket destinasi tidak ditemukan.</p>
                <Link href="/dashboard/destinations">
                    <Button variant="outline">Kembali</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                        {item.title}
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">
                        Status: {item.isActive ? "Aktif" : "Nonaktif"} · Urutan: {item.sortOrder}
                    </p>
                </div>
                <div className="flex gap-2">
                    <Link href="/dashboard/destinations">
                        <Button
                            variant="outline"
                            color="secondary"
                            size="sm"
                            leftIcon={FiArrowLeft}
                        >
                            Kembali
                        </Button>
                    </Link>
                    <Link href={`/dashboard/destinations/${item.id}/edit`}>
                        <Button size="sm" leftIcon={FiEdit2}>
                            Edit
                        </Button>
                    </Link>
                </div>
            </div>

            <Card className="max-w-2xl space-y-4 border border-gray-200">
                <div>
                    <p className="text-xs font-medium text-gray-500">URL Gambar</p>
                    <p className="mt-1 break-all text-sm text-gray-800">{item.image}</p>
                </div>
                <div>
                    <p className="text-xs font-medium text-gray-500">Daftar Tujuan</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-800">
                        {item.highlights.map((place) => (
                            <li key={`${item.id}-${place}`}>{place}</li>
                        ))}
                    </ul>
                </div>
            </Card>
        </div>
    );
}
