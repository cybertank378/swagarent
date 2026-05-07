//Files: src/modules/vehicle/application/usecase/CreateVehicleUseCase.ts

import slugify from "slugify";

import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AppError } from "@/core/errors/AppError";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    CreateVehicleRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import {
    CreateVehicleResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

import {
    VehicleEntity,
} from "@/modules/vehicle/domain/entity/VehicleEntity";
import {VehicleStatus} from "@/libs/enums";

export class CreateVehicleUseCase extends BaseUseCase<
    CreateVehicleRequestDTO,
    CreateVehicleResponseDTO
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,
    ) {
        super();
    }

    protected async handle(
        request: CreateVehicleRequestDTO,
    ): Promise<CreateVehicleResponseDTO> {
        const slug =
            slugify(
                request.name,
                {
                    lower: true,
                    strict: true,
                },
            );

        const existing =
            await this.repository.findBySlug({
                slug,
            });

        if (existing) {
            throw new AppError(
                "Vehicle already exists",
                409,
            );
        }

        const vehicle =
            new VehicleEntity({
                name: request.name,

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
                    request.status ??
                    VehicleStatus.AVAILABLE,

                isFeatured:
                    request.isFeatured ??
                    false,

                isActive:
                    request.isActive ??
                    true,
            });

        const created =
            await this.repository.createVehicle({
                entity:
                vehicle,
            });

        return {
            message:
                "Vehicle created successfully",

            vehicle: {
                id:
                    created.getId(),

                name:
                    created.getName(),

                slug:
                    created.getSlug(),

                subtitle:
                    created.getSubtitle(),

                type:
                    created.getType(),

                location:
                    created.getLocation(),

                fuel:
                    created.getFuel(),

                transmission:
                    created.getTransmission(),

                seats:
                    created.getSeats(),

                pricePerDay:
                    created.getPricePerDay(),

                imageBanner:
                    created.getImageBanner(),

                mileage:
                    created.getMileage(),

                overview:
                    created.getOverview(),

                status:
                    created.getStatus(),

                isFeatured:
                    created.getIsFeatured(),

                isActive:
                    created.getIsActive(),

                createdAt:
                    created.getCreatedAt(),

                updatedAt:
                    created.getUpdatedAt(),
            },
        };
    }
}