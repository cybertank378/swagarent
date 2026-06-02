// Files: src/modules/vehicle/server/getVehicle.ts

import { VehicleService } from "@/modules/vehicle/application/services/VehicleService";
import type { VehicleDetailResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import { VehicleRepository } from "@/modules/vehicle/infrastructure/repo/VehicleRepository";
import { LocalStorageService } from "@/shared/storage";

export async function getVehicle(slug: string): Promise<VehicleDetailResponseDTO | null> {
    const repository = new VehicleRepository();

    const storage = new LocalStorageService();

    const service = new VehicleService(repository, storage);

    const result = await service.findBySlug({
        slug,
    });

    if (!result.isSuccess) {
        return null;
    }

    return result.getValue() ?? null;
}
