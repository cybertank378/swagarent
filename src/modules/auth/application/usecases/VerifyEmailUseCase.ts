//Files: src/modules/auth/application/usecases/VerifyEmailUseCase.ts
import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AppError } from "@/core/errors/AppError";
import type { VerifyEmailRequestDTO } from "@/modules/auth/domain/dto/AuthRequestDTO";
import type { VerifyEmailResponseDTO } from "@/modules/auth/domain/dto/AuthResponseDTO";
import type { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";

export class VerifyEmailUseCase extends BaseUseCase<VerifyEmailRequestDTO, VerifyEmailResponseDTO> {
    constructor(private readonly repo: AuthRepositoryInterface) {
        super();
    }

    protected async handle(request: VerifyEmailRequestDTO): Promise<VerifyEmailResponseDTO> {
        const user = await this.repo.findByVerificationToken({
            token: request.token,
        });

        if (!user) {
            throw new AppError("Token verifikasi tidak valid", 400, "INVALID_VERIFY_TOKEN");
        }

        await this.repo.verifyUserEmail({
            userId: user.getId(),
        });

        return {
            success: true,

            message: "Email berhasil diverifikasi",
        };
    }
}
