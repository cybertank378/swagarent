//Files: src/modules/vehicle/application/usecase/DeleteVehicleUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AppError } from "@/core/errors/AppError";

import { StorageInterface } from "@/shared/storage/interfaces/StorageInterface";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    DeleteVehicleRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import {
    DeleteVehicleResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

export class DeleteVehicleUseCase extends BaseUseCase<
    DeleteVehicleRequestDTO,
    DeleteVehicleResponseDTO
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,

        private readonly storage: StorageInterface,
    ) {
        super();
    }

    protected async handle(
        request: DeleteVehicleRequestDTO,
    ): Promise<DeleteVehicleResponseDTO> {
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

        await this.storage.delete(
            vehicle.getImageBanner(),
        );

        await this.repository.deleteVehicle({
            id: request.id,
        });

        return {
            success: true,

            message:
                "Vehicle deleted successfully",
        };
    }
}