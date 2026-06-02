//Files: src/sections/vehicle/pages/VehiclePage
"use client";
import { useVehicleApi } from "@/modules/vehicle/presentation/hooks/useVehicleApi";
import VehicleBanner from "@/sections/vehicle/organisms/VehicleBanner";
import VehicleList from "@/sections/vehicle/organisms/VehicleList";

export default function VehiclePage() {
    const api = useVehicleApi();
    return (
        <main className="bg-white py-8">
            <VehicleBanner />
            <VehicleList api={api} />
        </main>
    );
}
