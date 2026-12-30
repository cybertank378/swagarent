// Files: src/app/api/public/_factory.ts

import { VehicleService } from "@/modules/vehicle/application/services/VehicleService";
import { VehicleRepository } from "@/modules/vehicle/infrastructure/repo/VehicleRepository";
import { createStorageService } from "@/shared/storage";

export function buildPublicVehicleService(): VehicleService {
    const repository = new VehicleRepository();
    const storage = createStorageService();
    return new VehicleService(repository, storage);
}
