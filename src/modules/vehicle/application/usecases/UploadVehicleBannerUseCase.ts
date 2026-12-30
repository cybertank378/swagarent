//Files: src/modules/vehicle/application/usecase/UploadVehicleBannerUseCase.ts
// src/modules/vehicle/application/use-cases/upload-banner/UploadVehicleBannerUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";
import type { UploadVehicleBannerRequestDTO } from "@/modules/vehicle/domain/dto/VehicleRequestDTO";
import type { UploadVehicleImageResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import { UploadFolder } from "@/shared/storage";
import type { StorageInterface } from "@/shared/storage/interfaces/StorageInterface";

export class UploadVehicleBannerUseCase extends BaseUseCase<
    UploadVehicleBannerRequestDTO,
    UploadVehicleImageResponseDTO
> {
    constructor(private readonly storage: StorageInterface) {
        super();
    }

    protected async handle(
        request: UploadVehicleBannerRequestDTO
    ): Promise<UploadVehicleImageResponseDTO> {
        const url = await this.storage.upload(request.file, UploadFolder.VEHICLES);

        return {
            url,

            message: "Banner uploaded successfully",
        };
    }
}
