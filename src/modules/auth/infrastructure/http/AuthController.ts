//Files: src/modules/auth/infrastructure/http/AuthController.ts

import { NextRequest } from "next/server";

import { Result } from "@/core/base/Result";

import { HttpResultHandler } from "@/core/utils/http/HttpResultHandler";

import { handleZodError } from "@/core/errors/handleZodError";

import {
  LoginSchema,
  RegisterSchema,
  LogoutSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
  VerifyEmailSchema,
  RefreshTokenSchema,
  CurrentUserSchema,
  RevokeSessionSchema,
} from "@/modules/auth/infrastructure/validators/AuthValidator";
import {AuthService} from "@/modules/auth/application/services/AuthServices";

export class AuthController {
  constructor(
      private readonly service: AuthService,
  ) {}

  /* =====================================================
   LOGIN
  ===================================================== */

  async login(
      request: NextRequest,
  ): Promise<Response> {
    try {
      const body =
          LoginSchema.parse(
              await request.json(),
          );

      const result =
          await this.service.login(
              body,
          );

      return HttpResultHandler.handle(
          result,
      );
    } catch (error) {
      return handleZodError(
          error,
      );
    }
  }

  /* =====================================================
   REGISTER
  ===================================================== */

  async register(
      request: NextRequest,
  ): Promise<Response> {
    try {
      const body =
          RegisterSchema.parse(
              await request.json(),
          );

      const result =
          await this.service.register(
              body,
          );

      return HttpResultHandler.handle(
          result,
          201,
      );
    } catch (error) {
      return handleZodError(
          error,
      );
    }
  }

  /* =====================================================
   LOGOUT
  ===================================================== */

  async logout(
      request: NextRequest,
  ): Promise<Response> {
    try {
      const body =
          LogoutSchema.parse(
              await request.json(),
          );

      const result =
          await this.service.logout(
              body,
          );

      return HttpResultHandler.handle(
          result,
      );
    } catch (error) {
      return handleZodError(
          error,
      );
    }
  }

  /* =====================================================
   FORGOT PASSWORD
  ===================================================== */

  async forgotPassword(
      request: NextRequest,
  ): Promise<Response> {
    try {
      const body =
          ForgotPasswordSchema.parse(
              await request.json(),
          );

      const result =
          await this.service.forgotPassword(
              body,
          );

      return HttpResultHandler.handle(
          result,
      );
    } catch (error) {
      return handleZodError(
          error,
      );
    }
  }

  /* =====================================================
   RESET PASSWORD
  ===================================================== */

  async resetPassword(
      request: NextRequest,
  ): Promise<Response> {
    try {
      const body =
          ResetPasswordSchema.parse(
              await request.json(),
          );

      const result =
          await this.service.resetPassword(
              body,
          );

      return HttpResultHandler.handle(
          result,
      );
    } catch (error) {
      return handleZodError(
          error,
      );
    }
  }

  /* =====================================================
   VERIFY EMAIL
  ===================================================== */

  async verifyEmail(
      request: NextRequest,
  ): Promise<Response> {
    try {
      const body =
          VerifyEmailSchema.parse(
              await request.json(),
          );

      const result =
          await this.service.verifyEmail(
              body,
          );

      return HttpResultHandler.handle(
          result,
      );
    } catch (error) {
      return handleZodError(
          error,
      );
    }
  }

  /* =====================================================
   REFRESH TOKEN
  ===================================================== */

  async refreshToken(
      request: NextRequest,
  ): Promise<Response> {
    try {
      const body =
          RefreshTokenSchema.parse(
              await request.json(),
          );

      const result =
          await this.service.refreshToken(
              body,
          );

      return HttpResultHandler.handle(
          result,
      );
    } catch (error) {
      return handleZodError(
          error,
      );
    }
  }

  /* =====================================================
   CURRENT USER
  ===================================================== */

  async currentUser(
      request: NextRequest,
  ): Promise<Response> {
    try {
      const token =
          request.headers.get(
              "authorization",
          );

      const parsed =
          CurrentUserSchema.parse({
            accessToken:
                token?.replace(
                    "Bearer ",
                    "",
                ),
          });

      const result =
          await this.service.currentUser(
              parsed,
          );

      if (!result.isSuccess) {
        return HttpResultHandler.handle(
            result,
        );
      }

      return HttpResultHandler.handle(
          Result.ok(
              result.getValue(),
          ),
      );
    } catch (error) {
      return handleZodError(
          error,
      );
    }
  }

  /* =====================================================
   REVOKE SESSION
  ===================================================== */

  async revokeSession(
      request: NextRequest,
  ): Promise<Response> {
    try {
      const body =
          RevokeSessionSchema.parse(
              await request.json(),
          );

      const result =
          await this.service.revokeSession(
              body,
          );

      return HttpResultHandler.handle(
          result,
      );
    } catch (error) {
      return handleZodError(
          error,
      );
    }
  }
}