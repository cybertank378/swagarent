//Files: src/modules/auth/infrastructure/http/AuthController.ts

import type { NextRequest } from "next/server";

import { Result } from "@/core/base/Result";
import { handleZodError } from "@/core/errors/handleZodError";
import { HttpResultHandler } from "@/core/utils/HttpResultHandler";
import type { AuthService } from "@/modules/auth/application/services/AuthServices";
import {
    ChangePasswordSchema,
    CurrentUserSchema,
    ForgotPasswordSchema,
    LoginSchema,
    LogoutSchema,
    RefreshTokenSchema,
    RegisterSchema,
    ResetPasswordSchema,
    RevokeSessionSchema,
    VerifyEmailSchema,
} from "@/modules/auth/infrastructure/validators/AuthValidator";
import { requireAuth } from "@/security/policyEngine";

export class AuthController {
    constructor(private readonly service: AuthService) {}

    /* =====================================================
   LOGIN
  ===================================================== */

    async login(request: NextRequest): Promise<Response> {
        try {
            const body = LoginSchema.parse(await request.json());

            const result = await this.service.login(body);

            return HttpResultHandler.handle(result);
        } catch (error) {
            return handleZodError(error);
        }
    }

    /* =====================================================
   REGISTER
  ===================================================== */

    async register(request: NextRequest): Promise<Response> {
        try {
            const body = RegisterSchema.parse(await request.json());

            const result = await this.service.register(body);

            return HttpResultHandler.handle(result, 201);
        } catch (error) {
            return handleZodError(error);
        }
    }

    /* =====================================================
   LOGOUT
  ===================================================== */

    async logout(request: NextRequest): Promise<Response> {
        try {
            const body = LogoutSchema.parse(await request.json());

            const result = await this.service.logout(body);

            return HttpResultHandler.handle(result);
        } catch (error) {
            return handleZodError(error);
        }
    }

    /* =====================================================
   FORGOT PASSWORD
  ===================================================== */

    async forgotPassword(request: NextRequest): Promise<Response> {
        try {
            const body = ForgotPasswordSchema.parse(await request.json());

            const result = await this.service.forgotPassword(body);

            return HttpResultHandler.handle(result);
        } catch (error) {
            return handleZodError(error);
        }
    }

    /* =====================================================
   RESET PASSWORD
  ===================================================== */

    async resetPassword(request: NextRequest): Promise<Response> {
        try {
            const body = ResetPasswordSchema.parse(await request.json());

            const result = await this.service.resetPassword(body);

            return HttpResultHandler.handle(result);
        } catch (error) {
            return handleZodError(error);
        }
    }

    /* =====================================================
   VERIFY EMAIL
  ===================================================== */

    async verifyEmail(request: NextRequest): Promise<Response> {
        try {
            const body = VerifyEmailSchema.parse(await request.json());

            const result = await this.service.verifyEmail(body);

            return HttpResultHandler.handle(result);
        } catch (error) {
            return handleZodError(error);
        }
    }

    /* =====================================================
   REFRESH TOKEN
  ===================================================== */

    async refreshToken(request: NextRequest): Promise<Response> {
        try {
            const body = RefreshTokenSchema.parse(await request.json());

            const result = await this.service.refreshToken(body);

            return HttpResultHandler.handle(result);
        } catch (error) {
            return handleZodError(error);
        }
    }

    /* =====================================================
   CURRENT USER
  ===================================================== */

    async currentUser(request: NextRequest): Promise<Response> {
        try {
            const token = request.headers.get("authorization");

            const parsed = CurrentUserSchema.parse({
                accessToken: token?.replace("Bearer ", ""),
            });

            const result = await this.service.currentUser(parsed);

            if (!result.isSuccess) {
                return HttpResultHandler.handle(result);
            }

            return HttpResultHandler.handle(Result.ok(result.getValue()));
        } catch (error) {
            return handleZodError(error);
        }
    }

    /* =====================================================
   REVOKE SESSION
  ===================================================== */

    async revokeSession(request: NextRequest): Promise<Response> {
        try {
            const body = RevokeSessionSchema.parse(await request.json());

            const result = await this.service.revokeSession(body);

            return HttpResultHandler.handle(result);
        } catch (error) {
            return handleZodError(error);
        }
    }

    /* =====================================================
   CHANGE PASSWORD
  ===================================================== */

    async changePassword(request: NextRequest): Promise<Response> {
        const auth = await requireAuth(request);
        if (!auth.ok) {
            return auth.response;
        }

        try {
            const body = ChangePasswordSchema.parse(await request.json());

            const result = await this.service.changePassword({
                userId: auth.user.sub,
                currentPassword: body.currentPassword,
                newPassword: body.newPassword,
                confirmNewPassword: body.confirmNewPassword,
            });

            return HttpResultHandler.handle(result);
        } catch (error) {
            return handleZodError(error);
        }
    }
}
