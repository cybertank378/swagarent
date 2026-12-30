// Files: src/sections/vehicle/organisms/DashboardVehicleDetailView.tsx

"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

import type { VehicleDetailResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import { useVehicleApi } from "@/modules/vehicle/presentation/hooks/useVehicleApi";
import { DashboardVehicleDetail } from "@/sections/vehicle/organisms/DashboardVehicleDetail";
import Button from "@/shared-ui/components/Button";
import { CustomToast } from "@/shared-ui/components/CustomToast";

export function DashboardVehicleDetailView() {
    const params = useParams<{ id: string }>();
    const vehicleId = params.id;

    const api = useVehicleApi();
    const apiRef = useRef(api);
    apiRef.current = api;

    const [detail, setDetail] = useState<VehicleDetailResponseDTO | null>(null);
    const [loading, setLoading] = useState(true);

    const loadDetail = useCallback(async () => {
        if (!vehicleId) return;
        try {
            const response = await apiRef.current.findById({ id: vehicleId });
            setDetail(response);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal memuat detail kendaraan";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        } finally {
            setLoading(false);
        }
    }, [vehicleId]);

    useEffect(() => {
        void loadDetail();
    }, [loadDetail]);

    if (loading) {
        return (
            <div className="py-12 text-center text-sm text-gray-500">Memuat detail armada...</div>
        );
    }

    if (!detail) {
        return (
            <div className="space-y-4 py-12 text-center">
                <p className="text-sm text-gray-600">Data kendaraan tidak ditemukan.</p>
                <Link href="/dashboard/vehicles">
                    <Button variant="outline">Kembali ke Daftar Armada</Button>
                </Link>
            </div>
        );
    }

    return <DashboardVehicleDetail detail={detail} />;
}
