//Files: src/modules/vehicle/application/usecase/CreateVehicleTermUseCase.ts
// src/modules/vehicle/application/use-cases/create-term/CreateVehicleTermUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";
import type { CreateVehicleTermRequestDTO } from "@/modules/vehicle/domain/dto/VehicleRequestDTO";
import type { VehicleTermResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import { VehicleTermEntity } from "@/modules/vehicle/domain/entity/VehicleTermEntity";
import type { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

export class CreateVehicleTermUseCase extends BaseUseCase<
    CreateVehicleTermRequestDTO,
    VehicleTermResponseDTO
> {
    constructor(private readonly repository: VehicleRepositoryInterface) {
        super();
    }

    protected async handle(request: CreateVehicleTermRequestDTO): Promise<VehicleTermResponseDTO> {
        const term = new VehicleTermEntity({
            vehicleId: request.vehicleId,

            content: request.content,

            sortOrder: request.sortOrder ?? 0,
        });

        const created = await this.repository.createTerm({
            entity: term,
        });

        return {
            id: created.getId(),

            vehicleId: created.getVehicleId(),

            content: created.getContent(),

            sortOrder: created.getSortOrder(),
        };
    }
}
