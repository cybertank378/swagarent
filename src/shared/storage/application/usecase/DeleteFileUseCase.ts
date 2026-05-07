//Files: src/shared/storage/application/usecase/DeleteFileUseCase.ts

import {BaseUseCase} from "@/core/base/BaseUseCase";

import {StorageInterface} from "@/shared/storage/interfaces/StorageInterface";

import {DeleteFileRequestDTO,} from "@/shared/storage/dto/UploadRequestDTO";

import {DeleteFileResponseDTO,} from "@/shared/storage/dto/UploadResponseDTO";

export class DeleteFileUseCase extends BaseUseCase<
    DeleteFileRequestDTO,
    DeleteFileResponseDTO
> {
    constructor(
        private readonly storage: StorageInterface,
    ) {
        super();
    }

    protected async handle(
        request: DeleteFileRequestDTO,
    ): Promise<DeleteFileResponseDTO> {
        await this.storage.delete(
            request.filepath,
        );

        return {
            success: true,

            message:
                "File berhasil dihapus",
        };
    }
}