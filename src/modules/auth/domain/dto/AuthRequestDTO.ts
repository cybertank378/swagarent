//Files: src/modules/auth/domain/dto/AuthRequestDTO.ts
// src/modules/auth/domain/dto/AuthRequestDTO.ts

/* =========================================================
 AUTH
 ========================================================= */

export interface LoginRequestDTO {
    email: string;
    password: string;
    ipAddress?: string;
    userAgent?: string;
}

export interface RegisterRequestDTO {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    image?: string | null;
}

export interface LogoutRequestDTO {
    sessionToken?: string;
    accessToken?: string;
    refreshToken?: string;
    allDevices?: boolean;
}

export interface ForgotPasswordRequestDTO {
    email: string;
    callbackUrl?: string;
}

export interface ResetPasswordRequestDTO {
    token: string;
    password: string;
    confirmPassword: string;
}

export interface VerifyEmailRequestDTO {
    token: string;
}

export interface RefreshTokenRequestDTO {
    refreshToken: string;
}

export interface RevokeSessionRequestDTO {
    sessionId: string;
}

export interface ChangePasswordRequestDTO {
    userId: string;
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
}

/* =========================================================
 PROFILE
 ========================================================= */

export interface CurrentUserRequestDTO {
    accessToken: string;
}

export interface UpdateProfileRequestDTO {
    userId: string;
    name?: string;
    image?: string | null;
}

export interface UpdateCustomerProfileRequestDTO {
    userId: string;
    identityType?: string | null;
    identityNumber?: string | null;
    photoUrl?: string | null;
    phoneNumber?: string | null;
    emergencyContact?: string | null;
    guarantor?: string | null;
    rentalAgreementNumber?: string | null;
}

/* =========================================================
 SESSION
 ========================================================= */

export interface GetUserSessionsRequestDTO {
    userId: string;
}

export interface RevokeAllSessionsRequestDTO {
    userId: string;
}

/* =========================================================
 EMAIL
 ========================================================= */

export interface ResendVerificationEmailRequestDTO {
    email: string;
}
