//Files: src/modules/auth/application/usecases/RevokeSessionUseCase.ts
import { BaseUseCase } from "@/core/base/BaseUseCase";
import type { RevokeSessionRequestDTO } from "@/modules/auth/domain/dto/AuthRepositoryRequestDTO";
import type { RevokeSessionResponseDTO } from "@/modules/auth/domain/dto/AuthResponseDTO";
import type { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";

export class RevokeSessionUseCase extends BaseUseCase<
    RevokeSessionRequestDTO,
    RevokeSessionResponseDTO
> {
    constructor(private readonly repo: AuthRepositoryInterface) {
        super();
    }

    protected async handle(request: RevokeSessionRequestDTO): Promise<RevokeSessionResponseDTO> {
        await this.repo.revokeSession({
            sessionId: request.sessionId,
        });

        return {
            success: true,

            message: "Session berhasil dicabut",
        };
    }
}
