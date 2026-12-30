// Files: src/sections/vehicle/organisms/DashboardVehicleEditView.tsx

"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

import type { VehicleDetailResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import { useVehicleApi } from "@/modules/vehicle/presentation/hooks/useVehicleApi";
import { DashboardVehicleForm } from "@/sections/vehicle/organisms/DashboardVehicleForm";
import { VehicleSubEntityPanel } from "@/sections/vehicle/organisms/VehicleSubEntityPanel";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";
import { CustomToast } from "@/shared-ui/components/CustomToast";

export default function EditDashboardVehiclePage() {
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
            const msg = err instanceof Error ? err.message : "Gagal memuat data kendaraan";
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
            <div className="py-12 text-center text-sm text-gray-500">
                Memuat form edit armada...
            </div>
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

    return (
        <div className="space-y-6">
            <DashboardVehicleForm mode="edit" initialVehicle={detail.vehicle} />

            <Card className="border border-gray-200">
                <VehicleSubEntityPanel detail={detail} onRefresh={loadDetail} />
            </Card>
        </div>
    );
}
