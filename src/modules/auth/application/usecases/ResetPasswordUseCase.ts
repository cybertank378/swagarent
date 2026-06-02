//Files: src/modules/auth/application/usecases/ResetPasswordUseCase.ts
import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AppError } from "@/core/errors/AppError";
import type { ResetPasswordRequestDTO } from "@/modules/auth/domain/dto/AuthRequestDTO";
import type { ResetPasswordResponseDTO } from "@/modules/auth/domain/dto/AuthResponseDTO";
import type { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";
import type { HashInterface } from "@/modules/auth/domain/interfaces/HashInterfaces";

export class ResetPasswordUseCase extends BaseUseCase<
    ResetPasswordRequestDTO,
    ResetPasswordResponseDTO
> {
    constructor(
        private readonly repo: AuthRepositoryInterface,

        private readonly hashService: HashInterface
    ) {
        super();
    }

    protected async handle(request: ResetPasswordRequestDTO): Promise<ResetPasswordResponseDTO> {
        const user = await this.repo.findByResetToken({
            token: request.token,
        });

        if (!user) {
            throw new AppError("Token reset password tidak valid", 400, "INVALID_RESET_TOKEN");
        }

        const hashedPassword = await this.hashService.hash(request.password);

        await this.repo.updatePassword({
            userId: user.getId(),

            password: hashedPassword,
        });

        await this.repo.clearResetToken({
            userId: user.getId(),
        });

        return {
            success: true,

            message: "Password berhasil direset",
        };
    }
}
