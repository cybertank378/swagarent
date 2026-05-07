//Files: src/modules/vehicle/application/usecase/DeleteVehicleTermUseCase.ts
// src/modules/vehicle/application/use-cases/delete-term/DeleteVehicleTermUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    DeleteVehicleTermRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

export class DeleteVehicleTermUseCase extends BaseUseCase<
    DeleteVehicleTermRequestDTO,
    void
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,
    ) {
        super();
    }

    protected async handle(
        request: DeleteVehicleTermRequestDTO,
    ): Promise<void> {
        await this.repository.deleteTerm({
            id: request.id,
        });
    }
}