//Files: src/modules/vehicle/application/usecase/UploadVehicleBannerUseCase.ts
// src/modules/vehicle/application/use-cases/upload-banner/UploadVehicleBannerUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";

import { UploadFolder } from "@/shared/storage";

import { StorageInterface } from "@/shared/storage/interfaces/StorageInterface";

import {
    UploadVehicleBannerRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import {
    UploadVehicleImageResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

export class UploadVehicleBannerUseCase extends BaseUseCase<
    UploadVehicleBannerRequestDTO,
    UploadVehicleImageResponseDTO
> {
    constructor(
        private readonly storage: StorageInterface,
    ) {
        super();
    }

    protected async handle(
        request: UploadVehicleBannerRequestDTO,
    ): Promise<UploadVehicleImageResponseDTO> {
        const url =
            await this.storage.upload(
                request.file,
                UploadFolder.VEHICLES,
            );

        return {
            url,

            message:
                "Banner uploaded successfully",
        };
    }
}