//Files: src/modules/vehicle/application/usecase/DeleteVehicleGalleryUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import type { DeleteVehicleGalleryRequestDTO } from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import type { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

export class DeleteVehicleGalleryUseCase extends BaseUseCase<DeleteVehicleGalleryRequestDTO, void> {
    constructor(private readonly repository: VehicleRepositoryInterface) {
        super();
    }

    protected async handle(request: DeleteVehicleGalleryRequestDTO): Promise<void> {
        await this.repository.deleteGallery({
            id: request.id,
        });
    }
}
