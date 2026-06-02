//Files: src/modules/auth/domain/dto/AuthRepositoryRequestDTO.t

import type { AccountEntity } from "@/modules/auth/domain/entity/AccountEntity";

import type { CustomerProfileEntity } from "@/modules/auth/domain/entity/CustomerProfileEntity";

import type { SessionEntity } from "@/modules/auth/domain/entity/SessionEntity";

import type { UserEntity } from "@/modules/auth/domain/entity/UserEntity";

import type { VerificationRequestEntity } from "@/modules/auth/domain/entity/VerificationRequestEntity";

/* =========================================================
 USER
 ========================================================= */

export interface FindUserByIdRequestDTO {
    id: string;
}

export interface FindUserByEmailRequestDTO {
    email: string;
}

export interface CreateUserRequestDTO {
    entity: UserEntity;
}

export interface UpdateUserRequestDTO {
    entity: UserEntity;
}

export interface SoftDeleteUserRequestDTO {
    id: string;
}

/* =========================================================
 PASSWORD
 ========================================================= */

export interface UpdatePasswordRequestDTO {
    userId: string;
    password: string;
}

export interface IncrementFailedAttemptsRequestDTO {
    userId: string;
}

export interface ResetFailedAttemptsRequestDTO {
    userId: string;
}

export interface LockAccountRequestDTO {
    userId: string;
    until: Date;
}

/* =========================================================
 RESET PASSWORD
 ========================================================= */

export interface CreateResetTokenRequestDTO {
    userId: string;
    token: string;
    expiresAt: Date;
}

export interface FindByResetTokenRequestDTO {
    token: string;
}

export interface ClearResetTokenRequestDTO {
    userId: string;
}

/* =========================================================
 EMAIL VERIFICATION
 ========================================================= */

export interface CreateVerificationTokenRequestDTO {
    userId: string;
    token: string;
    expiresAt: Date;
}

export interface FindByVerificationTokenRequestDTO {
    token: string;
}

export interface VerifyUserEmailRequestDTO {
    userId: string;
}

/* =========================================================
 SESSION
 ========================================================= */

export interface CreateSessionRequestDTO {
    entity: SessionEntity;
}

export interface FindSessionByTokenRequestDTO {
    token: string;
}

export interface FindUserSessionsRequestDTO {
    userId: string;
}

export interface RevokeSessionRequestDTO {
    sessionId: string;
}

export interface RevokeAllSessionsRequestDTO {
    userId: string;
}

/* =========================================================
 ACCOUNT
 ========================================================= */

export interface CreateAccountRequestDTO {
    entity: AccountEntity;
}

export interface FindAccountByProviderRequestDTO {
    provider: string;
    providerAccountId: string;
}

/* =========================================================
 VERIFICATION REQUEST
 ========================================================= */

export interface CreateVerificationRequestRequestDTO {
    entity: VerificationRequestEntity;
}

export interface FindVerificationRequestRequestDTO {
    token: string;
}

/* =========================================================
 CUSTOMER PROFILE
 ========================================================= */

export interface CreateCustomerProfileRequestDTO {
    entity: CustomerProfileEntity;
}

export interface UpdateCustomerProfileRequestDTO {
    entity: CustomerProfileEntity;
}

export interface FindCustomerProfileByUserIdRequestDTO {
    userId: string;
}
