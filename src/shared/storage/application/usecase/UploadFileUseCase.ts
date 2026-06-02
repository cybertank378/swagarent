//Files: src/shared/storage/application/usecase/UploadFileUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";
import type { UploadFileRequestDTO } from "@/shared/storage/dto/UploadRequestDTO";
import type { UploadFileResponseDTO } from "@/shared/storage/dto/UploadResponseDTO";
import type { StorageInterface } from "@/shared/storage/interfaces/StorageInterface";

export class UploadFileUseCase extends BaseUseCase<UploadFileRequestDTO, UploadFileResponseDTO> {
    constructor(private readonly storage: StorageInterface) {
        super();
    }

    protected async handle(request: UploadFileRequestDTO): Promise<UploadFileResponseDTO> {
        const url = await this.storage.upload(request.file, request.folder);

        return {
            url,
        };
    }
}
