//Files: src/modules/auth/application/usecases/RefreshTokenUseCase.ts
import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AppError } from "@/core/errors/AppError";

import { JwtInterface } from "@/modules/auth/domain/interfaces/JwtInterfaces";

import {
  RefreshTokenRequestDTO,
} from "@/modules/auth/domain/dto/AuthRequestDTO";

import {
  RefreshTokenResponseDTO,
} from "@/modules/auth/domain/dto/AuthResponseDTO";

export class RefreshTokenUseCase extends BaseUseCase<
    RefreshTokenRequestDTO,
    RefreshTokenResponseDTO
> {
  constructor(
      private readonly jwtService: JwtInterface,
  ) {
    super();
  }

  protected async handle(
      request: RefreshTokenRequestDTO,
  ): Promise<RefreshTokenResponseDTO> {
    try {
      const decoded =
          await this.jwtService.verifyRefreshToken(
              request.refreshToken,
          );

      const accessToken =
          await this.jwtService.generateAccessToken({
            sub:
            decoded.payload.sub,

            email:
            decoded.payload.email,

            role:
            decoded.payload.role,
          });

      return {
        token: {
          accessToken,

          refreshToken:
          request.refreshToken,

          expiresIn:
              60 *
              60 *
              24 *
              7,

          tokenType:
              "Bearer",
        },
      };
    } catch {
      throw new AppError(
          "Refresh token tidak valid",
          401,
          "INVALID_REFRESH_TOKEN",
      );
    }
  }
}