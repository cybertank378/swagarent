//Files: src/sections/vehicle/pages/VehiclePage
"use client"
import VehicleBanner from "@/sections/vehicle/organisms/VehicleBanner";
import VehicleList from "@/sections/vehicle/organisms/VehicleList";
import {useVehicleApi} from "@/modules/vehicle/presentation/hooks/useVehicleApi";



export default function VehiclePage() {
    const api = useVehicleApi();
    return (
        <main className="bg-white py-8">
            <VehicleBanner/>
            <VehicleList api={api}/>
        </main>
    );
}