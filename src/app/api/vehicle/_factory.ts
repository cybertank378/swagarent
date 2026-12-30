//Files: src/app/api/vehicle/_factory.ts.ts
// src/app/api/vehicle/_factory.ts

import { VehicleService } from "@/modules/vehicle/application/services/VehicleService";
import { VehicleController } from "@/modules/vehicle/infrastructure/http/VehicleController";
import { VehicleRepository } from "@/modules/vehicle/infrastructure/repo/VehicleRepository";
import { createStorageService } from "@/shared/storage";

/**
 * =========================================================
 * VEHICLE FACTORY
 * =========================================================
 */

export function buildVehicleController(): VehicleController {
    /**
     * =====================================================
     * INFRASTRUCTURE
     * =====================================================
     */

    const repository = new VehicleRepository();

    const storage = createStorageService();

    /**
     * =====================================================
     * APPLICATION
     * =====================================================
     */

    const vehicleService = new VehicleService(repository, storage);

    /**
     * =====================================================
     * CONTROLLER
     * =====================================================
     */

    return new VehicleController(vehicleService);
}
