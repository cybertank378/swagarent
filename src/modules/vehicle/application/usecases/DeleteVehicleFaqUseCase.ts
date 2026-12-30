//Files: src/modules/vehicle/application/usecase/DeleteVehicleFaqUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";
import type { DeleteVehicleFaqRequestDTO } from "@/modules/vehicle/domain/dto/VehicleRequestDTO";
import type { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

export class DeleteVehicleFaqUseCase extends BaseUseCase<DeleteVehicleFaqRequestDTO, void> {
    constructor(private readonly repository: VehicleRepositoryInterface) {
        super();
    }

    protected async handle(request: DeleteVehicleFaqRequestDTO): Promise<void> {
        await this.repository.deleteFaq({
            id: request.id,
        });
    }
}
