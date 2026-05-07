//Files: src/modules/vehicle/application/usecase/CreateVehicleFaqUseCase.ts
// src/modules/vehicle/application/use-cases/create-faq/CreateVehicleFaqUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import {
    VehicleFaqEntity,
} from "@/modules/vehicle/domain/entity/VehicleFaqEntity";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    CreateVehicleFaqRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import {
    VehicleFaqResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

export class CreateVehicleFaqUseCase extends BaseUseCase<
    CreateVehicleFaqRequestDTO,
    VehicleFaqResponseDTO
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,
    ) {
        super();
    }

    protected async handle(
        request: CreateVehicleFaqRequestDTO,
    ): Promise<VehicleFaqResponseDTO> {
        const faq =
            new VehicleFaqEntity({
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

        const created =
            await this.repository.createFaq({
                entity: faq,
            });

        return {
            id: created.getId(),

            vehicleId:
                created.getVehicleId(),

            question:
                created.getQuestion(),

            answer:
                created.getAnswer(),

            sortOrder:
                created.getSortOrder(),
        };
    }
}
