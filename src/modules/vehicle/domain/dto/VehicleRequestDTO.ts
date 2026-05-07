//Files: src/modules/vehicle/domain/dto/VehicleRequestDTO.ts

import {
    FuelType,
    TransmissionType,
    VehicleStatus,
    VehicleType,
} from "@/libs/enums";

/* =========================================================
 VEHICLE
 ========================================================= */

export interface CreateVehicleRequestDTO {
    name: string;

    subtitle: string;

    type: VehicleType;

    location: string;

    fuel: FuelType;

    transmission: TransmissionType;

    seats: number;

    pricePerDay: number;

    imageBanner: string;

    mileage?: string;

    overview: string;

    status?: VehicleStatus;

    isFeatured?: boolean;

    isActive?: boolean;
}

export interface UpdateVehicleRequestDTO {
    id: string;

    name: string;

    subtitle: string;

    type: VehicleType;

    location: string;

    fuel: FuelType;

    transmission: TransmissionType;

    seats: number;

    pricePerDay: number;

    imageBanner: string;

    mileage?: string;

    overview: string;

    status: VehicleStatus;

    isFeatured: boolean;

    isActive: boolean;
}

export interface DeleteVehicleRequestDTO {
    id: string;
}

export interface FindVehicleByIdRequestDTO {
    id: string;
}

export interface FindVehicleBySlugRequestDTO {
    slug: string;
}

export interface UpdateVehicleStatusRequestDTO {
    id: string;

    status: VehicleStatus;
}

export interface UpdateVehicleFeaturedRequestDTO {
    id: string;

    isFeatured: boolean;
}

/* =========================================================
 VEHICLE GALLERY
 ========================================================= */

export interface CreateVehicleGalleryRequestDTO {
    vehicleId: string;

    imageUrl: string;

    sortOrder?: number;
}

export interface DeleteVehicleGalleryRequestDTO {
    id: string;
}

/* =========================================================
 VEHICLE FAQ
 ========================================================= */

export interface CreateVehicleFaqRequestDTO {
    vehicleId: string;

    question: string;

    answer: string;

    sortOrder?: number;
}

export interface UpdateVehicleFaqRequestDTO {
    id: string;

    vehicleId: string;

    question: string;

    answer: string;

    sortOrder?: number;
}

export interface DeleteVehicleFaqRequestDTO {
    id: string;
}

/* =========================================================
 VEHICLE TERM
 ========================================================= */

export interface CreateVehicleTermRequestDTO {
    vehicleId: string;

    content: string;

    sortOrder?: number;
}

export interface UpdateVehicleTermRequestDTO {
    id: string;

    vehicleId: string;

    content: string;

    sortOrder?: number;
}

export interface DeleteVehicleTermRequestDTO {
    id: string;
}

/* =========================================================
 VEHICLE EXCLUDED
 ========================================================= */

export interface CreateVehicleExcludedRequestDTO {
    vehicleId: string;

    content: string;

    sortOrder?: number;
}

export interface UpdateVehicleExcludedRequestDTO {
    id: string;

    vehicleId: string;

    content: string;

    sortOrder?: number;
}

export interface DeleteVehicleExcludedRequestDTO {
    id: string;
}

/* =========================================================
 UPLOAD
 ========================================================= */

export interface UploadVehicleBannerRequestDTO {
    file: File;
}

export interface UploadVehicleGalleryRequestDTO {
    vehicleId: string;

    file: File;

    sortOrder?: number;
}