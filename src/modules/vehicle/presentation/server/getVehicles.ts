//Files: src/modules/vehicle/presentation/server/getVehicles.ts

import { VehicleService } from "@/modules/vehicle/application/services/VehicleService";
import type { VehicleResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

import { VehicleRepository } from "@/modules/vehicle/infrastructure/repo/VehicleRepository";

import { LocalStorageService } from "@/shared/storage";

export async function getVehicles(): Promise<ReadonlyArray<VehicleResponseDTO>> {
    const repository = new VehicleRepository();

    const storage = new LocalStorageService();

    const service = new VehicleService(repository, storage);

    const result = await service.findAll();

    if (!result.isSuccess || result.getValue() === null) {
        return [];
    }

    return result.getValue() ?? [];
}
