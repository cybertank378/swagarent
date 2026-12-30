//Files: src/modules/auth/application/usecases/LogoutUseCase.ts
import { BaseUseCase } from "@/core/base/BaseUseCase";
import type { LogoutRequestDTO } from "@/modules/auth/domain/dto/AuthRequestDTO";
import type { LogoutResponseDTO } from "@/modules/auth/domain/dto/AuthResponseDTO";
import type { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";
import type { CookieInterface } from "@/modules/auth/domain/interfaces/CookieInterfaces";

export class LogoutUseCase extends BaseUseCase<LogoutRequestDTO, LogoutResponseDTO> {
    constructor(
        private readonly repo: AuthRepositoryInterface,

        private readonly cookieService: CookieInterface
    ) {
        super();
    }

    protected async handle(request: LogoutRequestDTO): Promise<LogoutResponseDTO> {
        if (request.sessionToken) {
            const session = await this.repo.findSessionByToken({
                token: request.sessionToken,
            });

            if (session) {
                await this.repo.revokeSession({
                    sessionId: session.getId(),
                });
            }
        }

        await this.cookieService.delete("access_token");
        await this.cookieService.delete("refresh_token");

        return {
            success: true,

            message: "Logout berhasil",
        };
    }
}
