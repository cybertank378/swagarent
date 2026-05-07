//Files: src/modules/vehicle/application/usecase/UpdateVehicleFaqUseCase.ts
// src/modules/vehicle/application/use-cases/update-faq/UpdateVehicleFaqUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import {
    VehicleFaqEntity,
} from "@/modules/vehicle/domain/entity/VehicleFaqEntity";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    UpdateVehicleFaqRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import {
    VehicleFaqResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

export class UpdateVehicleFaqUseCase extends BaseUseCase<
    UpdateVehicleFaqRequestDTO,
    VehicleFaqResponseDTO
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,
    ) {
        super();
    }

    protected async handle(
        request: UpdateVehicleFaqRequestDTO,
    ): Promise<VehicleFaqResponseDTO> {
        const faq =
            new VehicleFaqEntity({
                id: request.id,

                vehicleId:
                request.vehicleId,

                question:
                request.question,

                answer:
                request.answer,

                sortOrder:
                    request.sortOrder ??
                    0,
            });

        const updated =
            await this.repository.updateFaq({
                entity: faq,
            });

        return {
            id: updated.getId(),

            vehicleId:
                updated.getVehicleId(),

            question:
                updated.getQuestion(),

            answer:
                updated.getAnswer(),

            sortOrder:
                updated.getSortOrder(),
        };
    }
}
