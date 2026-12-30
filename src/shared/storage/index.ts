//Files: src/shared/storage/index.ts

import { getEnv } from "@/core/env";
import { LocalStorageService } from "./application/services/LocalStorageService";
import { R2StorageService } from "./application/services/R2StorageService";
import type { StorageInterface } from "./interfaces/StorageInterface";

export * from "./application/services/LocalStorageService";
export * from "./application/services/R2StorageService";
export * from "./application/usecase/DeleteFileUseCase";
export * from "./application/usecase/UploadFileUseCase";
export * from "./constants/UploadFolder";
export * from "./dto/UploadRequestDTO";
export * from "./dto/UploadResponseDTO";
export * from "./interfaces/StorageInterface";

export function createStorageService(): StorageInterface {
    const { STORAGE_DRIVER: driver } = getEnv();

    if (driver === "r2") {
        return new R2StorageService();
    }

    return new LocalStorageService();
}
