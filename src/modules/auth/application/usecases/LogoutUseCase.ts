//Files: src/modules/auth/application/usecases/LogoutUseCase.ts
import { BaseUseCase } from "@/core/base/BaseUseCase";

import { CookieInterface } from "@/modules/auth/domain/interfaces/CookieInterfaces";

import { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";

import {
  LogoutRequestDTO,
} from "@/modules/auth/domain/dto/AuthRequestDTO";

import {
  LogoutResponseDTO,
} from "@/modules/auth/domain/dto/AuthResponseDTO";

export class LogoutUseCase extends BaseUseCase<
    LogoutRequestDTO,
    LogoutResponseDTO
> {
  constructor(
      private readonly repo: AuthRepositoryInterface,

      private readonly cookieService: CookieInterface,
  ) {
    super();
  }

  protected async handle(
      request: LogoutRequestDTO,
  ): Promise<LogoutResponseDTO> {
    if (request.sessionToken) {
      const session =
          await this.repo.findSessionByToken({
            token:
            request.sessionToken,
          });

      if (session) {
        await this.repo.revokeSession({
          sessionId:
              session.getId(),
        });
      }
    }

    await this.cookieService.delete(
        "refresh_token",
    );

    return {
      success: true,

      message:
          "Logout berhasil",
    };
  }
}