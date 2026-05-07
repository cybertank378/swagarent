//Files: src/modules/vehicle/application/usecase/FindVehicleByIdUseCase.ts
// src/modules/vehicle/application/use-cases/find-vehicle-by-id/FindVehicleByIdUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AppError } from "@/core/errors/AppError";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    FindVehicleByIdRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import {
    VehicleDetailResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

export class FindVehicleByIdUseCase extends BaseUseCase<
    FindVehicleByIdRequestDTO,
    VehicleDetailResponseDTO
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,
    ) {
        super();
    }

    protected async handle(
        request: FindVehicleByIdRequestDTO,
    ): Promise<VehicleDetailResponseDTO> {
        const vehicle =
            await this.repository.findById({
                id: request.id,
            });

        if (!vehicle) {
            throw new AppError(
                "Vehicle not found",
                404,
            );
        }

        const galleries =
            await this.repository.findGalleryByVehicleId(
                {
                    vehicleId:
                        vehicle.getId(),
                },
            );

        const faqs =
            await this.repository.findFaqByVehicleId(
                {
                    vehicleId:
                        vehicle.getId(),
                },
            );

        const terms =
            await this.repository.findTermByVehicleId(
                {
                    vehicleId:
                        vehicle.getId(),
                },
            );

        const excluded =
            await this.repository.findExcludedByVehicleId(
                {
                    vehicleId:
                        vehicle.getId(),
                },
            );

        return {
            vehicle: {
                id: vehicle.getId(),

                name:
                    vehicle.getName(),

                slug:
                    vehicle.getSlug(),

                subtitle:
                    vehicle.getSubtitle(),

                type:
                    vehicle.getType(),

                location:
                    vehicle.getLocation(),

                fuel:
                    vehicle.getFuel(),

                transmission:
                    vehicle.getTransmission(),

                seats:
                    vehicle.getSeats(),

                pricePerDay:
                    vehicle.getPricePerDay(),

                imageBanner:
                    vehicle.getImageBanner(),

                mileage:
                    vehicle.getMileage(),

                overview:
                    vehicle.getOverview(),

                status:
                    vehicle.getStatus(),

                isFeatured:
                    vehicle.getIsFeatured(),

                isActive:
                    vehicle.getIsActive(),

                createdAt:
                    vehicle.getCreatedAt(),

                updatedAt:
                    vehicle.getUpdatedAt(),
            },

            galleries:
                galleries.map(
                    (item) => ({
                        id: item.getId(),

                        vehicleId:
                            item.getVehicleId(),

                        imageUrl:
                            item.getImageUrl(),

                        sortOrder:
                            item.getSortOrder(),
                    }),
                ),

            faqs: faqs.map(
                (item) => ({
                    id: item.getId(),

                    vehicleId:
                        item.getVehicleId(),

                    question:
                        item.getQuestion(),

                    answer:
                        item.getAnswer(),

                    sortOrder:
                        item.getSortOrder(),
                }),
            ),

            terms: terms.map(
                (item) => ({
                    id: item.getId(),

                    vehicleId:
                        item.getVehicleId(),

                    content:
                        item.getContent(),

                    sortOrder:
                        item.getSortOrder(),
                }),
            ),

            excluded:
                excluded.map(
                    (item) => ({
                        id: item.getId(),

                        vehicleId:
                            item.getVehicleId(),

                        content:
                            item.getContent(),

                        sortOrder:
                            item.getSortOrder(),
                    }),
                ),
        };
    }
}