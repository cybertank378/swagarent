//Files: src/shared/storage/application/usecase/UploadFileUseCase.ts

import {BaseUseCase} from "@/core/base/BaseUseCase";

import {StorageInterface} from "@/shared/storage/interfaces/StorageInterface";

import {UploadFileRequestDTO,} from "@/shared/storage/dto/UploadRequestDTO";

import {UploadFileResponseDTO,} from "@/shared/storage/dto/UploadResponseDTO";

export class UploadFileUseCase extends BaseUseCase<
    UploadFileRequestDTO,
    UploadFileResponseDTO
> {
    constructor(
        private readonly storage: StorageInterface,
    ) {
        super();
    }

    protected async handle(
        request: UploadFileRequestDTO,
    ): Promise<UploadFileResponseDTO> {
        const url =
            await this.storage.upload(
                request.file,
                request.folder,
            );

        return {
            url,
        };
    }
}