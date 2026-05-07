//Files: src/modules/vehicle/application/usecase/CreateVehicleExcludedUseCase.ts
// src/modules/vehicle/application/use-cases/create-excluded/CreateVehicleExcludedUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import {
    VehicleExcludedEntity,
} from "@/modules/vehicle/domain/entity/VehicleExcludedEntity";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    CreateVehicleExcludedRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import {
    VehicleExcludedResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

export class CreateVehicleExcludedUseCase extends BaseUseCase<
    CreateVehicleExcludedRequestDTO,
    VehicleExcludedResponseDTO
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,
    ) {
        super();
    }

    protected async handle(
        request: CreateVehicleExcludedRequestDTO,
    ): Promise<VehicleExcludedResponseDTO> {
        const excluded =
            new VehicleExcludedEntity({
                vehicleId:
                request.vehicleId,

                content:
                request.content,

                sortOrder:
                    request.sortOrder ??
                    0,
            });

        const created =
            await this.repository.createExcluded(
                {
                    entity:
                    excluded,
                },
            );

        return {
            id: created.getId(),

            vehicleId:
                created.getVehicleId(),

            content:
                created.getContent(),

            sortOrder:
                created.getSortOrder(),
        };
    }
}