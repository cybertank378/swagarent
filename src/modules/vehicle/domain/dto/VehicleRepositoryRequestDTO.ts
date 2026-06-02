//Files: src/modules/vehicle/domain/dto/VehicleRepositoryRequestDTO.ts

import type { VehicleEntity } from "@/modules/vehicle/domain/entity/VehicleEntity";
import type { VehicleExcludedEntity } from "@/modules/vehicle/domain/entity/VehicleExcludedEntity";
import type { VehicleFaqEntity } from "@/modules/vehicle/domain/entity/VehicleFaqEntity";
import type { VehicleGalleryEntity } from "@/modules/vehicle/domain/entity/VehicleGalleryEntity";
import type { VehicleTermEntity } from "@/modules/vehicle/domain/entity/VehicleTermEntity";

/* =========================================================
 VEHICLE
 ========================================================= */

export interface RepositoryFindVehicleByIdRequestDTO {
    id: string;
}

export interface RepositoryFindVehicleBySlugRequestDTO {
    slug: string;
}

export interface RepositoryCreateVehicleRequestDTO {
    entity: VehicleEntity;
}

export interface RepositoryUpdateVehicleRequestDTO {
    entity: VehicleEntity;
}

export interface RepositoryDeleteVehicleRequestDTO {
    id: string;
}

/* =========================================================
 VEHICLE GALLERY
 ========================================================= */

export interface RepositoryCreateVehicleGalleryRequestDTO {
    entity: VehicleGalleryEntity;
}

export interface RepositoryDeleteVehicleGalleryRequestDTO {
    id: string;
}

export interface RepositoryFindVehicleGalleryRequestDTO {
    vehicleId: string;
}

/* =========================================================
 VEHICLE FAQ
 ========================================================= */

export interface RepositoryCreateVehicleFaqRequestDTO {
    entity: VehicleFaqEntity;
}

export interface RepositoryUpdateVehicleFaqRequestDTO {
    entity: VehicleFaqEntity;
}

export interface RepositoryDeleteVehicleFaqRequestDTO {
    id: string;
}

export interface RepositoryFindVehicleFaqRequestDTO {
    vehicleId: string;
}

/* =========================================================
 VEHICLE TERM
 ========================================================= */

export interface RepositoryCreateVehicleTermRequestDTO {
    entity: VehicleTermEntity;
}

export interface RepositoryUpdateVehicleTermRequestDTO {
    entity: VehicleTermEntity;
}

export interface RepositoryDeleteVehicleTermRequestDTO {
    id: string;
}

export interface RepositoryFindVehicleTermRequestDTO {
    vehicleId: string;
}

/* =========================================================
 VEHICLE EXCLUDED
 ========================================================= */

export interface RepositoryCreateVehicleExcludedRequestDTO {
    entity: VehicleExcludedEntity;
}

export interface RepositoryUpdateVehicleExcludedRequestDTO {
    entity: VehicleExcludedEntity;
}

export interface RepositoryDeleteVehicleExcludedRequestDTO {
    id: string;
}

export interface RepositoryFindVehicleExcludedRequestDTO {
    vehicleId: string;
}
