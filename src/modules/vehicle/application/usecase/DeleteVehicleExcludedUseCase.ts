//Files: src/modules/vehicle/application/usecase/DeleteVehicleExcludedUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

import {
    DeleteVehicleExcludedRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

export class DeleteVehicleExcludedUseCase extends BaseUseCase<
    DeleteVehicleExcludedRequestDTO,
    void
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,
    ) {
        super();
    }

    protected async handle(
        request: DeleteVehicleExcludedRequestDTO,
    ): Promise<void> {
        await this.repository.deleteExcluded({
            id: request.id,
        });
    }
}