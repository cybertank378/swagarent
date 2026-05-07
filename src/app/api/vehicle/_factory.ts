//Files: src/app/api/vehicle/_factory.ts.ts
// src/app/api/vehicle/_factory.ts

import { VehicleController }from "@/modules/vehicle/infrastructure/http/VehicleController";
import { VehicleService }from "@/modules/vehicle/application/services/VehicleService";
import { VehicleRepository } from "@/modules/vehicle/infrastructure/repo/VehicleRepository";
import {LocalStorageService} from "@/shared/storage";


/**
 * =========================================================
 * VEHICLE FACTORY
 * =========================================================
 */

export function buildVehicleController():
    VehicleController {
    /**
     * =====================================================
     * INFRASTRUCTURE
     * =====================================================
     */

    const repository =
        new VehicleRepository();

    const storage =
        new LocalStorageService();

    /**
     * =====================================================
     * APPLICATION
     * =====================================================
     */

    const vehicleService =
        new VehicleService(
            repository,
            storage,
        );

    /**
     * =====================================================
     * CONTROLLER
     * =====================================================
     */

    return new VehicleController(
        vehicleService,
    );
}