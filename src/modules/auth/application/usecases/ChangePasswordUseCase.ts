//Files: src/modules/auth/application/usecases/ChangePasswordUseCase.ts

import { BaseUseCase } from "@/core/base/BaseUseCase";
import { AppError } from "@/core/errors/AppError";
import type { ChangePasswordRequestDTO } from "@/modules/auth/domain/dto/AuthRequestDTO";
import type { ChangePasswordResponseDTO } from "@/modules/auth/domain/dto/AuthResponseDTO";
import type { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";
import type { HashInterface } from "@/modules/auth/domain/interfaces/HashInterfaces";

export class ChangePasswordUseCase extends BaseUseCase<
    ChangePasswordRequestDTO,
    ChangePasswordResponseDTO
> {
    constructor(
        private readonly repo: AuthRepositoryInterface,
        private readonly hashService: HashInterface
    ) {
        super();
    }

    protected async handle(request: ChangePasswordRequestDTO): Promise<ChangePasswordResponseDTO> {
        const user = await this.repo.findById({
            id: request.userId,
        });

        if (!user) {
            throw new AppError("Pengguna tidak ditemukan", 404, "USER_NOT_FOUND");
        }

        const isCurrentPasswordValid = await this.hashService.compare(
            request.currentPassword,
            user.getPassword()
        );

        if (!isCurrentPasswordValid) {
            throw new AppError("Password saat ini tidak sesuai", 400, "INVALID_CURRENT_PASSWORD");
        }

        if (request.currentPassword === request.newPassword) {
            throw new AppError(
                "Password baru tidak boleh sama dengan password saat ini",
                400,
                "PASSWORD_UNCHANGED"
            );
        }

        const hashedPassword = await this.hashService.hash(request.newPassword);

        await this.repo.updatePassword({
            userId: user.getId(),
            password: hashedPassword,
        });

        return {
            success: true,
            message: "Password berhasil diubah",
        };
    }
}
