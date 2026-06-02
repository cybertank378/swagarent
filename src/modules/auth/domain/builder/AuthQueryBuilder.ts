//Files: src/modules/auth/domain/builder/AuthQueryBuilder.ts

import type { Prisma } from "@/generated/prisma";

export class AuthQueryBuilder {
    /* =========================================================
   USER
   ========================================================= */

    static userBasicSelect() {
        return {
            id: true,
            name: true,
            email: true,
            image: true,
            role: true,
            emailVerified: true,
            createdAt: true,
            updatedAt: true,
        } satisfies Prisma.UserSelect;
    }

    static userAuthSelect() {
        return {
            id: true,
            name: true,
            email: true,
            password: true,
            image: true,
            role: true,
            emailVerified: true,
            resetToken: true,
            resetTokenExpires: true,
            verifyToken: true,
            verifyTokenExpires: true,
            createdAt: true,
            updatedAt: true,
            deletedAt: true,
        } satisfies Prisma.UserSelect;
    }

    static userProfileSelect() {
        return {
            id: true,
            name: true,
            email: true,
            image: true,
            role: true,

            customerProfile: {
                select: {
                    id: true,
                    identityType: true,
                    identityNumber: true,
                    photoUrl: true,
                    phoneNumber: true,
                    emergencyContact: true,
                    guarantor: true,
                    rentalAgreementNumber: true,
                },
            },
        } satisfies Prisma.UserSelect;
    }

    /* =========================================================
   SESSION
   ========================================================= */

    static sessionSelect() {
        return {
            id: true,
            userId: true,
            expires: true,
            sessionToken: true,
            accessToken: true,
            createdAt: true,
            updatedAt: true,
            deletedAt: true,
        } satisfies Prisma.SessionSelect;
    }

    /* =========================================================
   ACCOUNT
   ========================================================= */

    static accountSelect() {
        return {
            id: true,
            userId: true,
            providerType: true,
            provider: true,
            providerAccountId: true,
            refreshToken: true,
            accessToken: true,
            accessTokenExpires: true,
            createdAt: true,
            updatedAt: true,
            deletedAt: true,
        } satisfies Prisma.AccountSelect;
    }

    /* =========================================================
   VERIFICATION REQUEST
   ========================================================= */

    static verificationRequestSelect() {
        return {
            id: true,
            identifier: true,
            token: true,
            expires: true,
            createdAt: true,
            updatedAt: true,
            deletedAt: true,
        } satisfies Prisma.VerificationRequestSelect;
    }

    /* =========================================================
   CUSTOMER PROFILE
   ========================================================= */

    static customerProfileSelect() {
        return {
            id: true,
            userId: true,
            identityType: true,
            identityNumber: true,
            photoUrl: true,
            phoneNumber: true,
            emergencyContact: true,
            guarantor: true,
            rentalAgreementNumber: true,
            createdAt: true,
            updatedAt: true,
            deletedAt: true,
        } satisfies Prisma.CustomerProfileSelect;
    }
}

/* =========================================================
 PAYLOAD TYPES
 ========================================================= */

export type UserBasicPayload = Prisma.UserGetPayload<{
    select: ReturnType<typeof AuthQueryBuilder.userBasicSelect>;
}>;

export type UserAuthPayload = Prisma.UserGetPayload<{
    select: ReturnType<typeof AuthQueryBuilder.userAuthSelect>;
}>;

export type UserProfilePayload = Prisma.UserGetPayload<{
    select: ReturnType<typeof AuthQueryBuilder.userProfileSelect>;
}>;

export type SessionPayload = Prisma.SessionGetPayload<{
    select: ReturnType<typeof AuthQueryBuilder.sessionSelect>;
}>;

export type AccountPayload = Prisma.AccountGetPayload<{
    select: ReturnType<typeof AuthQueryBuilder.accountSelect>;
}>;

export type VerificationRequestPayload = Prisma.VerificationRequestGetPayload<{
    select: ReturnType<typeof AuthQueryBuilder.verificationRequestSelect>;
}>;

export type CustomerProfilePayload = Prisma.CustomerProfileGetPayload<{
    select: ReturnType<typeof AuthQueryBuilder.customerProfileSelect>;
}>;
