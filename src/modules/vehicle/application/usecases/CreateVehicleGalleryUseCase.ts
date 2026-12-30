//Files: src/modules/vehicle/application/usecase/CreateVehicleGalleryUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AppError } from "@/core/errors/AppError";
import type { CreateVehicleGalleryRequestDTO } from "@/modules/vehicle/domain/dto/VehicleRequestDTO";
import type { VehicleGalleryResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import { VehicleGalleryEntity } from "@/modules/vehicle/domain/entity/VehicleGalleryEntity";
import type { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

export class CreateVehicleGalleryUseCase extends BaseUseCase<
    CreateVehicleGalleryRequestDTO,
    VehicleGalleryResponseDTO
> {
    constructor(private readonly repository: VehicleRepositoryInterface) {
        super();
    }

    protected async handle(
        request: CreateVehicleGalleryRequestDTO
    ): Promise<VehicleGalleryResponseDTO> {
        const vehicle = await this.repository.findById({
            id: request.vehicleId,
        });

        if (!vehicle) {
            throw new AppError("Vehicle not found", 404);
        }

        const gallery = new VehicleGalleryEntity({
            vehicleId: request.vehicleId,

            imageUrl: request.imageUrl,

            sortOrder: request.sortOrder ?? 0,
        });

        const created = await this.repository.createGallery({
            entity: gallery,
        });

        return {
            id: created.getId(),

            vehicleId: created.getVehicleId(),

            imageUrl: created.getImageUrl(),

            sortOrder: created.getSortOrder(),
        };
    }
}
