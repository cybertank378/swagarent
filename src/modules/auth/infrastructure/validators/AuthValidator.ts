//Files: src/modules/auth/infrastructure/validators/AuthValidator.ts

import { z } from "zod";

/* =========================================================
 LOGIN
 ========================================================= */

export const LoginSchema = z.object({
    email: z.email({
        error: "Format email tidak valid",
    }),

    password: z
        .string()
        .min(1, {
            error: "Password wajib diisi",
        }),
});

/* =========================================================
 REGISTER
 ========================================================= */

export const RegisterSchema = z
    .object({
        name: z
            .string()
            .min(3, {
                error:
                    "Nama minimal 3 karakter",
            })
            .max(100, {
                error:
                    "Nama maksimal 100 karakter",
            }),

        email: z.email({
            error:
                "Format email tidak valid",
        }),

        password: z
            .string()
            .min(6, {
                error:
                    "Password minimal 6 karakter",
            })
            .max(100, {
                error:
                    "Password maksimal 100 karakter",
            }),

        confirmPassword:
            z.string().min(1, {
                error:
                    "Konfirmasi password wajib diisi",
            }),
    })
    .refine(
        (data) =>
            data.password ===
            data.confirmPassword,
        {
            path: ["confirmPassword"],
            error:
                "Konfirmasi password tidak cocok",
        },
    );

/* =========================================================
 LOGOUT
 ========================================================= */

export const LogoutSchema =
    z.object({
        sessionToken:
            z.string().optional(),
    });

/* =========================================================
 FORGOT PASSWORD
 ========================================================= */

export const ForgotPasswordSchema =
    z.object({
        email: z.email({
            error:
                "Format email tidak valid",
        }),
    });

/* =========================================================
 RESET PASSWORD
 ========================================================= */

export const ResetPasswordSchema =
    z
        .object({
            token: z
                .string()
                .min(1, {
                    error:
                        "Token wajib diisi",
                }),

            password: z
                .string()
                .min(6, {
                    error:
                        "Password minimal 6 karakter",
                }),

            confirmPassword:
                z.string().min(1, {
                    error:
                        "Konfirmasi password wajib diisi",
                }),
        })
        .refine(
            (data) =>
                data.password ===
                data.confirmPassword,
            {
                path: [
                    "confirmPassword",
                ],
                error:
                    "Konfirmasi password tidak cocok",
            },
        );

/* =========================================================
 VERIFY EMAIL
 ========================================================= */

export const VerifyEmailSchema =
    z.object({
        token: z
            .string()
            .min(1, {
                error:
                    "Token verifikasi wajib diisi",
            }),
    });

/* =========================================================
 REFRESH TOKEN
 ========================================================= */

export const RefreshTokenSchema =
    z.object({
        refreshToken:
            z.string().min(1, {
                error:
                    "Refresh token wajib diisi",
            }),
    });

/* =========================================================
 CURRENT USER
 ========================================================= */

export const CurrentUserSchema =
    z.object({
        accessToken:
            z.string().min(1, {
                error:
                    "Access token wajib diisi",
            }),
    });

/* =========================================================
 REVOKE SESSION
 ========================================================= */

export const RevokeSessionSchema =
    z.object({
        sessionId: z.uuid({
            error:
                "Format session id tidak valid",
        }),
    });