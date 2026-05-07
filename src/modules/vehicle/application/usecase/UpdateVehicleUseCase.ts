//Files: src/modules/vehicle/application/usecase/UpdateVehicleUseCase.ts

import slugify from "slugify";

import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AppError } from "@/core/errors/AppError";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    UpdateVehicleRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import {
    UpdateVehicleResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

import {
    VehicleEntity,
} from "@/modules/vehicle/domain/entity/VehicleEntity";

export class UpdateVehicleUseCase extends BaseUseCase<
    UpdateVehicleRequestDTO,
    UpdateVehicleResponseDTO
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,
    ) {
        super();
    }

    protected async handle(
        request: UpdateVehicleRequestDTO,
    ): Promise<UpdateVehicleResponseDTO> {
        const current =
            await this.repository.findById({
                id: request.id,
            });

        if (!current) {
            throw new AppError(
                "Vehicle not found",
                404,
            );
        }

        const slug =
            slugify(
                request.name,
                {
                    lower: true,
                    strict: true,
                },
            );

        const vehicle =
            new VehicleEntity({
                id: current.getId(),

                name:
                request.name,

                slug,

                subtitle:
                request.subtitle,

                type:
                request.type,

                location:
                request.location,

                fuel:
                request.fuel,

                transmission:
                request.transmission,

                seats:
                request.seats,

                pricePerDay:
                request.pricePerDay,

                imageBanner:
                request.imageBanner,

                mileage:
                request.mileage,

                overview:
                request.overview,

                status:
                request.status,

                isFeatured:
                request.isFeatured,

                isActive:
                request.isActive,

                createdAt:
                    current.getCreatedAt(),
            });

        const updated =
            await this.repository.updateVehicle({
                entity:
                vehicle,
            });

        return {
            message:
                "Vehicle updated successfully",

            vehicle: {
                id:
                    updated.getId(),

                name:
                    updated.getName(),

                slug:
                    updated.getSlug(),

                subtitle:
                    updated.getSubtitle(),

                type:
                    updated.getType(),

                location:
                    updated.getLocation(),

                fuel:
                    updated.getFuel(),

                transmission:
                    updated.getTransmission(),

                seats:
                    updated.getSeats(),

                pricePerDay:
                    updated.getPricePerDay(),

                imageBanner:
                    updated.getImageBanner(),

                mileage:
                    updated.getMileage(),

                overview:
                    updated.getOverview(),

                status:
                    updated.getStatus(),

                isFeatured:
                    updated.getIsFeatured(),

                isActive:
                    updated.getIsActive(),

                createdAt:
                    updated.getCreatedAt(),

                updatedAt:
                    updated.getUpdatedAt(),
            },
        };
    }
}
