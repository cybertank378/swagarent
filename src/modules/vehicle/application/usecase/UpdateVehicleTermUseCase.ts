//Files: src/modules/vehicle/application/usecase/UpdateVehicleTermUseCase.ts

// src/modules/vehicle/application/use-cases/update-term/UpdateVehicleTermUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import {
    VehicleTermEntity,
} from "@/modules/vehicle/domain/entity/VehicleTermEntity";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    UpdateVehicleTermRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import {
    VehicleTermResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

export class UpdateVehicleTermUseCase extends BaseUseCase<
    UpdateVehicleTermRequestDTO,
    VehicleTermResponseDTO
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,
    ) {
        super();
    }

    protected async handle(
        request: UpdateVehicleTermRequestDTO,
    ): Promise<VehicleTermResponseDTO> {
        const term =
            new VehicleTermEntity({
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
            await this.repository.updateTerm(
                {
                    entity:
                    term,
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
