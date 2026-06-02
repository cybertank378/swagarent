// Files: src/sections/vehicle/pages/VehicleDetailPage.tsx

import type { VehicleDetailResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

import VehicleDetailContent from "@/sections/vehicle/organisms/VehicleDetailContent";

/* =========================================================
 TYPES
========================================================= */

interface Props {
    vehicle: VehicleDetailResponseDTO;
}

/* =========================================================
 COMPONENT
========================================================= */

export default function VehicleDetailPage({ vehicle }: Props) {
    return (
        <main className="bg-white py-8">
            <VehicleDetailContent vehicle={vehicle} />
        </main>
    );
}
