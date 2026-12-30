//Files: src/modules/vehicle/application/usecase/UploadVehicleGalleryUseCase.ts
// src/modules/vehicle/application/use-cases/upload-gallery/UploadVehicleGalleryUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";
import type { UploadVehicleGalleryRequestDTO } from "@/modules/vehicle/domain/dto/VehicleRequestDTO";
import type { UploadVehicleImageResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import { VehicleGalleryEntity } from "@/modules/vehicle/domain/entity/VehicleGalleryEntity";
import type { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";
import { UploadFolder } from "@/shared/storage";
import type { StorageInterface } from "@/shared/storage/interfaces/StorageInterface";

export class UploadVehicleGalleryUseCase extends BaseUseCase<
    UploadVehicleGalleryRequestDTO,
    UploadVehicleImageResponseDTO
> {
    constructor(
        private readonly repository: VehicleRepositoryInterface,

        private readonly storage: StorageInterface
    ) {
        super();
    }

    protected async handle(
        request: UploadVehicleGalleryRequestDTO
    ): Promise<UploadVehicleImageResponseDTO> {
        const url = await this.storage.upload(request.file, UploadFolder.VEHICLES);

        const gallery = new VehicleGalleryEntity({
            vehicleId: request.vehicleId,

            imageUrl: url,

            sortOrder: request.sortOrder ?? 0,
        });

        await this.repository.createGallery({
            entity: gallery,
        });

        return {
            url,

            message: "Gallery uploaded successfully",
        };
    }
}
