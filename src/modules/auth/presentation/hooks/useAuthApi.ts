//Files: src/modules/auth/presentation/hooks/useAuthApi.ts

"use client";

import { useState } from "react";

import {
    safeJson,
    toApiError,
    parseError,
    type ApiError,
} from "@/core/errors/ApiError";

import {
    LoginRequestDTO,
    RegisterRequestDTO,
    LogoutRequestDTO,
    ForgotPasswordRequestDTO,
    ResetPasswordRequestDTO,
    VerifyEmailRequestDTO,
    RefreshTokenRequestDTO,
    CurrentUserRequestDTO,
    ChangePasswordRequestDTO,
    ResendVerificationEmailRequestDTO,
    UpdateProfileRequestDTO,
    GetUserSessionsRequestDTO,
} from "@/modules/auth/domain/dto/AuthRequestDTO";

import {
    LoginResponseDTO,
    RegisterResponseDTO,
    LogoutResponseDTO,
    ForgotPasswordResponseDTO,
    ResetPasswordResponseDTO,
    VerifyEmailResponseDTO,
    RefreshTokenResponseDTO,
    CurrentUserResponseDTO,
    ChangePasswordResponseDTO,
    ResendVerificationEmailResponseDTO,
    UpdateProfileResponseDTO,
    GetUserSessionsResponseDTO,
} from "@/modules/auth/domain/dto/AuthResponseDTO";

import {
    RevokeSessionRequestDTO,
    UpdateCustomerProfileRequestDTO,
    FindCustomerProfileByUserIdRequestDTO,
} from "@/modules/auth/domain/dto/AuthRepositoryRequestDTO";

import {
    CustomerProfileResponseDTO,
    RevokeSessionResponseDTO,
    UpdateCustomerProfileResponseDTO,
} from "@/modules/auth/domain/dto/AuthResponseDTO";

/* =========================================================
 HOOK
 ========================================================= */

export function useAuthApi() {
    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState<ApiError | null>(
            null,
        );

    const clearError = () =>
        setError(null);

    /* =========================================================
     INTERNAL REQUEST
     ========================================================= */

    const request = async <
        TResponse,
    >(
        input: RequestInfo,
        init?: RequestInit,
    ): Promise<TResponse> => {
        const response =
            await fetch(input, {
                credentials:
                    "include",

                ...init,

                headers: {
                    "Content-Type":
                        "application/json",

                    ...(init?.headers ??
                        {}),
                },
            });

        return safeJson<TResponse>(
            response,
        );
    };

    /* =========================================================
     REQUEST WRAPPER
     ========================================================= */

    const execute = async <
        TResponse,
    >(
        callback: () => Promise<TResponse>,
        fallbackMessage: string,
    ): Promise<TResponse> => {
        setLoading(true);

        clearError();

        try {
            return await callback();
        } catch (
            err: unknown
            ) {
            const apiError =
                toApiError(
                    err,
                    fallbackMessage,
                );

            setError(apiError);

            throw apiError;
        } finally {
            setLoading(false);
        }
    };

    /* =========================================================
     LOGIN
     ========================================================= */

    const login = async (
        payload: LoginRequestDTO,
    ): Promise<LoginResponseDTO> => {
        return execute(
            () =>
                request<LoginResponseDTO>(
                    "/api/auth/login",
                    {
                        method:
                            "POST",

                        body: JSON.stringify(
                            payload,
                        ),
                    },
                ),

            "Login gagal",
        );
    };

    /* =========================================================
     REGISTER
     ========================================================= */

    const register = async (
        payload: RegisterRequestDTO,
    ): Promise<RegisterResponseDTO> => {
        return execute(
            () =>
                request<RegisterResponseDTO>(
                    "/api/auth/register",
                    {
                        method:
                            "POST",

                        body: JSON.stringify(
                            payload,
                        ),
                    },
                ),

            "Registrasi gagal",
        );
    };

    /* =========================================================
     LOGOUT
     ========================================================= */

    const logout = async (
        payload: LogoutRequestDTO,
    ): Promise<LogoutResponseDTO> => {
        return execute(
            async () => {
                const res =
                    await fetch(
                        "/api/auth/logout",
                        {
                            method:
                                "POST",

                            credentials:
                                "include",

                            body: JSON.stringify(
                                payload,
                            ),
                        },
                    );

                if (
                    !res.ok
                ) {
                    throw await parseError(
                        res,
                    );
                }

                return safeJson<LogoutResponseDTO>(
                    res,
                );
            },

            "Logout gagal",
        );
    };

    /* =========================================================
     FORGOT PASSWORD
     ========================================================= */

    const forgotPassword =
        async (
            payload: ForgotPasswordRequestDTO,
        ): Promise<ForgotPasswordResponseDTO> => {
            return execute(
                () =>
                    request<ForgotPasswordResponseDTO>(
                        "/api/auth/forgot-password",
                        {
                            method:
                                "POST",

                            body: JSON.stringify(
                                payload,
                            ),
                        },
                    ),

                "Gagal meminta reset password",
            );
        };

    /* =========================================================
     RESET PASSWORD
     ========================================================= */

    const resetPassword =
        async (
            payload: ResetPasswordRequestDTO,
        ): Promise<ResetPasswordResponseDTO> => {
            return execute(
                () =>
                    request<ResetPasswordResponseDTO>(
                        "/api/auth/reset-password",
                        {
                            method:
                                "POST",

                            body: JSON.stringify(
                                payload,
                            ),
                        },
                    ),

                "Gagal reset password",
            );
        };

    /* =========================================================
     VERIFY EMAIL
     ========================================================= */

    const verifyEmail =
        async (
            payload: VerifyEmailRequestDTO,
        ): Promise<VerifyEmailResponseDTO> => {
            return execute(
                () =>
                    request<VerifyEmailResponseDTO>(
                        "/api/auth/verify-email",
                        {
                            method:
                                "POST",

                            body: JSON.stringify(
                                payload,
                            ),
                        },
                    ),

                "Verifikasi email gagal",
            );
        };

    /* =========================================================
     REFRESH TOKEN
     ========================================================= */

    const refreshToken =
        async (
            payload: RefreshTokenRequestDTO,
        ): Promise<RefreshTokenResponseDTO> => {
            return execute(
                () =>
                    request<RefreshTokenResponseDTO>(
                        "/api/auth/refresh-token",
                        {
                            method:
                                "POST",

                            body: JSON.stringify(
                                payload,
                            ),
                        },
                    ),

                "Refresh token gagal",
            );
        };

    /* =========================================================
     CURRENT USER
     ========================================================= */

    const currentUser =
        async (
            payload: CurrentUserRequestDTO,
        ): Promise<CurrentUserResponseDTO> => {
            return execute(
                () =>
                    request<CurrentUserResponseDTO>(
                        "/api/auth/current-user",
                        {
                            method:
                                "GET",

                            headers:
                                {
                                    Authorization: `Bearer ${payload.accessToken}`,
                                },
                        },
                    ),

                "Gagal mengambil user",
            );
        };

    /* =========================================================
     CHANGE PASSWORD
     ========================================================= */

    const changePassword =
        async (
            payload: ChangePasswordRequestDTO,
        ): Promise<ChangePasswordResponseDTO> => {
            return execute(
                () =>
                    request<ChangePasswordResponseDTO>(
                        "/api/auth/change-password",
                        {
                            method:
                                "POST",

                            body: JSON.stringify(
                                payload,
                            ),
                        },
                    ),

                "Gagal mengubah password",
            );
        };

    /* =========================================================
     RESEND VERIFICATION EMAIL
     ========================================================= */

    const resendVerificationEmail =
        async (
            payload: ResendVerificationEmailRequestDTO,
        ): Promise<ResendVerificationEmailResponseDTO> => {
            return execute(
                () =>
                    request<ResendVerificationEmailResponseDTO>(
                        "/api/auth/resend-verification-email",
                        {
                            method:
                                "POST",

                            body: JSON.stringify(
                                payload,
                            ),
                        },
                    ),

                "Gagal mengirim ulang email verifikasi",
            );
        };

    /* =========================================================
     UPDATE PROFILE
     ========================================================= */

    const updateProfile =
        async (
            payload: UpdateProfileRequestDTO,
        ): Promise<UpdateProfileResponseDTO> => {
            return execute(
                () =>
                    request<UpdateProfileResponseDTO>(
                        "/api/auth/update-profile",
                        {
                            method:
                                "PUT",

                            body: JSON.stringify(
                                payload,
                            ),
                        },
                    ),

                "Gagal update profile",
            );
        };

    /* =========================================================
     GET USER SESSIONS
     ========================================================= */

    const getUserSessions =
        async (
            payload: GetUserSessionsRequestDTO,
        ): Promise<GetUserSessionsResponseDTO> => {
            return execute(
                () =>
                    request<GetUserSessionsResponseDTO>(
                        `/api/auth/sessions?userId=${payload.userId}`,
                        {
                            method:
                                "GET",
                        },
                    ),

                "Gagal mengambil session user",
            );
        };

    /* =========================================================
     REVOKE SESSION
     ========================================================= */

    const revokeSession =
        async (
            payload: RevokeSessionRequestDTO,
        ): Promise<RevokeSessionResponseDTO> => {
            return execute(
                () =>
                    request<RevokeSessionResponseDTO>(
                        "/api/auth/revoke-session",
                        {
                            method:
                                "POST",

                            body: JSON.stringify(
                                payload,
                            ),
                        },
                    ),

                "Gagal revoke session",
            );
        };

    /* =========================================================
     UPDATE CUSTOMER PROFILE
     ========================================================= */

    const updateCustomerProfile =
        async (
            payload: UpdateCustomerProfileRequestDTO,
        ): Promise<UpdateCustomerProfileResponseDTO> => {
            return execute(
                () =>
                    request<UpdateCustomerProfileResponseDTO>(
                        "/api/auth/customer-profile",
                        {
                            method:
                                "PUT",

                            body: JSON.stringify(
                                payload,
                            ),
                        },
                    ),

                "Gagal update customer profile",
            );
        };

    /* =========================================================
     GET CUSTOMER PROFILE
     ========================================================= */

    const getCustomerProfile =
        async (
            payload: FindCustomerProfileByUserIdRequestDTO,
        ): Promise<CustomerProfileResponseDTO> => {
            return execute(
                () =>
                    request<CustomerProfileResponseDTO>(
                        `/api/auth/customer-profile/${payload.userId}`,
                        {
                            method:
                                "GET",
                        },
                    ),

                "Gagal mengambil customer profile",
            );
        };

    /* =========================================================
     RETURN
     ========================================================= */

    return {
        loading,
        error,
        clearError,

        login,
        register,
        logout,
        forgotPassword,
        resetPassword,
        verifyEmail,
        refreshToken,
        currentUser,
        changePassword,
        resendVerificationEmail,
        updateProfile,
        getUserSessions,
        revokeSession,
        updateCustomerProfile,
        getCustomerProfile,
    };
}