//Files: src/modules/vehicle/application/usecase/UpdateVehicleExcludedUseCase.ts
// src/modules/vehicle/application/use-cases/update-excluded/UpdateVehicleExcludedUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import {
    VehicleExcludedEntity,
} from "@/modules/vehicle/domain/entity/VehicleExcludedEntity";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    UpdateVehicleExcludedRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import {
    VehicleExcludedResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

export class UpdateVehicleExcludedUseCase extends BaseUseCase<
    UpdateVehicleExcludedRequestDTO,
    VehicleExcludedResponseDTO
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,
    ) {
        super();
    }

    protected async handle(
        request: UpdateVehicleExcludedRequestDTO,
    ): Promise<VehicleExcludedResponseDTO> {
        const excluded =
            new VehicleExcludedEntity({
                id: request.id,

                vehicleId:
                request.vehicleId,

                content:
                request.content,

                sortOrder:
                    request.sortOrder ??
                    0,
            });

        const updated =
            await this.repository.updateExcluded(
                {
                    entity:
                    excluded,
                },
            );

        return {
            id: updated.getId(),

            vehicleId:
                updated.getVehicleId(),

            content:
                updated.getContent(),

            sortOrder:
                updated.getSortOrder(),
        };
    }
}