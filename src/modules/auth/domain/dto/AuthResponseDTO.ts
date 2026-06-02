//Files: src/modules/auth/domain/dto/AuthResponseDTO.ts

/* =========================================================
 SHARED
 ========================================================= */

import type { Role } from "@/libs/enums";

export interface AuthUserResponseDTO {
    id: string;
    name: string;
    email: string;
    role: Role;
    image?: string | null;
    emailVerified?: Date | null;
    createdAt?: Date;
    updatedAt?: Date | null;
}

export interface AuthTokenResponseDTO {
    accessToken: string;
    refreshToken?: string;
    expiresIn?: number;
    tokenType?: string;
}

/* =========================================================
 AUTH
 ========================================================= */

export interface LoginResponseDTO {
    user: AuthUserResponseDTO;
    token: AuthTokenResponseDTO;
}

export interface RegisterResponseDTO {
    user: AuthUserResponseDTO;
    message: string;
}

export interface LogoutResponseDTO {
    success: boolean;
    message: string;
}

export interface ForgotPasswordResponseDTO {
    success: boolean;
    message: string;
}

export interface ResetPasswordResponseDTO {
    success: boolean;
    message: string;
}

export interface VerifyEmailResponseDTO {
    success: boolean;
    message: string;
}

export interface RefreshTokenResponseDTO {
    token: AuthTokenResponseDTO;
}

export interface ChangePasswordResponseDTO {
    success: boolean;
    message: string;
}

/* =========================================================
 PROFILE
 ========================================================= */

export interface CurrentUserResponseDTO {
    user: AuthUserResponseDTO;
}

export interface UpdateProfileResponseDTO {
    user: AuthUserResponseDTO;
    message: string;
}

export interface CustomerProfileResponseDTO {
    id: string;
    userId: string;
    identityType?: string | null;
    identityNumber?: string | null;
    photoUrl?: string | null;
    phoneNumber?: string | null;
    emergencyContact?: string | null;
    guarantor?: string | null;
    rentalAgreementNumber?: string | null;
    createdAt?: Date;
    updatedAt?: Date | null;
}

export interface UpdateCustomerProfileResponseDTO {
    profile: CustomerProfileResponseDTO;
    message: string;
}

/* =========================================================
 SESSION
 ========================================================= */

export interface SessionResponseDTO {
    id: string;
    userId: string;
    sessionToken: string;
    accessToken: string;
    expires: Date;
    createdAt?: Date;
    updatedAt?: Date | null;
}

export interface GetUserSessionsResponseDTO {
    sessions: ReadonlyArray<SessionResponseDTO>;
}

export interface RevokeSessionResponseDTO {
    success: boolean;
    message: string;
}

export interface RevokeAllSessionsResponseDTO {
    success: boolean;
    message: string;
}

/* =========================================================
 EMAIL
 ========================================================= */

export interface ResendVerificationEmailResponseDTO {
    success: boolean;
    message: string;
}
