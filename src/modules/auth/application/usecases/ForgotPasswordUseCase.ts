//Files: src/modules/auth/application/usecases/ForgotPasswordUseCase.ts
import { randomUUID } from "crypto";

import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";

import { MailInterface } from "@/modules/auth/domain/interfaces/MailInterfaces";

import {
  ForgotPasswordRequestDTO,
} from "@/modules/auth/domain/dto/AuthRequestDTO";

import {
  ForgotPasswordResponseDTO,
} from "@/modules/auth/domain/dto/AuthResponseDTO";

export class ForgotPasswordUseCase extends BaseUseCase<
    ForgotPasswordRequestDTO,
    ForgotPasswordResponseDTO
> {
  constructor(
      private readonly repo: AuthRepositoryInterface,

      private readonly mailService: MailInterface,
  ) {
    super();
  }

  protected async handle(
      request: ForgotPasswordRequestDTO,
  ): Promise<ForgotPasswordResponseDTO> {
    const user =
        await this.repo.findByEmail({
          email: request.email,
        });

    if (user) {
      const token =
          randomUUID();

      await this.repo.createResetToken(
          {
            userId:
                user.getId(),

            token,

            expiresAt:
                new Date(
                    Date.now() +
                    1000 *
                    60 *
                    30,
                ),
          },
      );

      await this.mailService.sendResetPasswordMail(
          {
            email:
                user.getEmail(),

            token,
          },
      );
    }

    return {
      success: true,

      message:
          "Link reset password telah dikirim",
    };
  }
}