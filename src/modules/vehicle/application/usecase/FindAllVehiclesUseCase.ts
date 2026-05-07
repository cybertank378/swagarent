//Files: src/modules/vehicle/application/usecase/FindAllVehiclesUseCase.ts
// src/modules/vehicle/application/use-cases/find-all-vehicles/FindAllVehiclesUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    VehicleResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

export class FindAllVehiclesUseCase extends BaseUseCase<
    void,
    ReadonlyArray<VehicleResponseDTO>
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,
    ) {
        super();
    }

    protected async handle(): Promise<
        ReadonlyArray<VehicleResponseDTO>
    > {
        const vehicles =
            await this.repository.findAll();

        return vehicles.map(
            (vehicle) => ({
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
            }),
        );
    }
}