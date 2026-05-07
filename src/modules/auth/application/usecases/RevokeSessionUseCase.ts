//Files: src/modules/auth/application/usecases/RevokeSessionUseCase.ts
import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";

import {
  RevokeSessionRequestDTO,
} from "@/modules/auth/domain/dto/AuthRepositoryRequestDTO";

import {
  RevokeSessionResponseDTO,
} from "@/modules/auth/domain/dto/AuthResponseDTO";

export class RevokeSessionUseCase extends BaseUseCase<
    RevokeSessionRequestDTO,
    RevokeSessionResponseDTO
> {
  constructor(
      private readonly repo: AuthRepositoryInterface,
  ) {
    super();
  }

  protected async handle(
      request: RevokeSessionRequestDTO,
  ): Promise<RevokeSessionResponseDTO> {
    await this.repo.revokeSession({
      sessionId:
      request.sessionId,
    });

    return {
      success: true,

      message:
          "Session berhasil dicabut",
    };
  }
}