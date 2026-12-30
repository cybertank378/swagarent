//Files: src/modules/destination/application/services/DestinationService.ts

import { Result } from "@/core/base/Result";
import { AppError } from "@/core/errors/AppError";
import type {
    CreateDestinationRequestDTO,
    DestinationResponseDTO,
    UpdateDestinationRequestDTO,
} from "@/modules/destination/domain/dto/DestinationDTO";
import type { DestinationRepositoryInterface } from "@/modules/destination/domain/interfaces/DestinationRepositoryInterface";

export class DestinationService {
    constructor(private readonly repo: DestinationRepositoryInterface) {}

    async findAll(onlyActive = false): Promise<Result<DestinationResponseDTO[]>> {
        try {
            const list = await this.repo.findAll(onlyActive);
            return Result.ok(list);
        } catch (error) {
            return Result.fail(
                error instanceof AppError
                    ? error
                    : new AppError("Gagal memuat daftar destinasi", 500, "DESTINATION_FETCH_ERROR")
            );
        }
    }

    async create(payload: CreateDestinationRequestDTO): Promise<Result<DestinationResponseDTO>> {
        try {
            const created = await this.repo.create(payload);
            return Result.ok(created);
        } catch (error) {
            return Result.fail(
                error instanceof AppError
                    ? error
                    : new AppError("Gagal membuat destinasi", 500, "DESTINATION_CREATE_ERROR")
            );
        }
    }

    async update(payload: UpdateDestinationRequestDTO): Promise<Result<DestinationResponseDTO>> {
        try {
            const existing = await this.repo.findById(payload.id);
            if (!existing) {
                return Result.fail(
                    new AppError("Destinasi tidak ditemukan", 404, "DESTINATION_NOT_FOUND")
                );
            }

            const updated = await this.repo.update(payload);
            return Result.ok(updated);
        } catch (error) {
            return Result.fail(
                error instanceof AppError
                    ? error
                    : new AppError("Gagal memperbarui destinasi", 500, "DESTINATION_UPDATE_ERROR")
            );
        }
    }

    async delete(id: string): Promise<Result<{ success: boolean }>> {
        try {
            const existing = await this.repo.findById(id);
            if (!existing) {
                return Result.fail(
                    new AppError("Destinasi tidak ditemukan", 404, "DESTINATION_NOT_FOUND")
                );
            }

            await this.repo.delete(id);
            return Result.ok({ success: true });
        } catch (error) {
            return Result.fail(
                error instanceof AppError
                    ? error
                    : new AppError("Gagal menghapus destinasi", 500, "DESTINATION_DELETE_ERROR")
            );
        }
    }
}
