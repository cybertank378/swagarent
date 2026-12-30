//Files: src/modules/auth/infrastructure/repositories/AuthRepository.ts

import { AppError } from "@/core/errors/AppError";
import { prisma } from "@/libs/prisma";
import {
    AuthQueryBuilder,
    type CustomerProfilePayload,
    type SessionPayload,
    type UserAuthPayload,
    type VerificationRequestPayload,
} from "@/modules/auth/domain/builder/AuthQueryBuilder";
import type {
    ClearResetTokenRequestDTO,
    CreateAccountRequestDTO,
    CreateCustomerProfileRequestDTO,
    CreateResetTokenRequestDTO,
    CreateSessionRequestDTO,
    CreateUserRequestDTO,
    CreateVerificationRequestRequestDTO,
    CreateVerificationTokenRequestDTO,
    FindAccountByProviderRequestDTO,
    FindByResetTokenRequestDTO,
    FindByVerificationTokenRequestDTO,
    FindCustomerProfileByUserIdRequestDTO,
    FindSessionByTokenRequestDTO,
    FindUserByEmailRequestDTO,
    FindUserByIdRequestDTO,
    FindUserSessionsRequestDTO,
    FindVerificationRequestRequestDTO,
    IncrementFailedAttemptsRequestDTO,
    LockAccountRequestDTO,
    ResetFailedAttemptsRequestDTO,
    RevokeAllSessionsRequestDTO,
    RevokeSessionRequestDTO,
    SoftDeleteUserRequestDTO,
    UpdateCustomerProfileRequestDTO,
    UpdatePasswordRequestDTO,
    UpdateUserRequestDTO,
    VerifyUserEmailRequestDTO,
} from "@/modules/auth/domain/dto/AuthRepositoryRequestDTO";
import type { AccountEntity } from "@/modules/auth/domain/entity/AccountEntity";
import type { CustomerProfileEntity } from "@/modules/auth/domain/entity/CustomerProfileEntity";

import type { SessionEntity } from "@/modules/auth/domain/entity/SessionEntity";
import type { UserEntity } from "@/modules/auth/domain/entity/UserEntity";
import type { VerificationRequestEntity } from "@/modules/auth/domain/entity/VerificationRequestEntity";
import type { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";

import {
    CustomerProfileMapper,
    SessionMapper,
    UserMapper,
    VerificationRequestMapper,
} from "@/modules/auth/domain/mapper";

export class AuthRepository implements AuthRepositoryInterface {
    /* =====================================================
   USER
  ===================================================== */

    async findAll(): Promise<ReadonlyArray<UserEntity>> {
        const result: UserAuthPayload[] = await prisma.user.findMany({
            select: AuthQueryBuilder.userAuthSelect(),
        });

        return result.map((item: UserAuthPayload) => UserMapper.toEntity(item));
    }

    async findById(dto: FindUserByIdRequestDTO): Promise<UserEntity | null> {
        const result: UserAuthPayload | null = await prisma.user.findUnique({
            where: {
                id: dto.id,
            },

            select: AuthQueryBuilder.userAuthSelect(),
        });

        return result ? UserMapper.toEntity(result) : null;
    }

    async findByEmail(dto: FindUserByEmailRequestDTO): Promise<UserEntity | null> {
        const result: UserAuthPayload | null = await prisma.user.findUnique({
            where: {
                email: dto.email,
            },

            select: AuthQueryBuilder.userAuthSelect(),
        });

        return result ? UserMapper.toEntity(result) : null;
    }

    async create(dto: CreateUserRequestDTO): Promise<UserEntity> {
        const roleCode = dto.entity.getRole();
        const result: UserAuthPayload = await prisma.user.create({
            data: {
                ...UserMapper.toObject(dto.entity),
                role: {
                    connectOrCreate: {
                        where: { code: roleCode },
                        create: {
                            code: roleCode,
                            name: roleCode,
                        },
                    },
                },
            },

            select: AuthQueryBuilder.userAuthSelect(),
        });

        return UserMapper.toEntity(result);
    }

    async createUser(dto: CreateUserRequestDTO): Promise<UserEntity> {
        return this.create(dto);
    }

    async update(dto: UpdateUserRequestDTO): Promise<UserEntity> {
        const id = dto.entity.getId();

        if (!id) {
            throw new Error("User id is required");
        }

        const roleCode = dto.entity.getRole();
        const result: UserAuthPayload = await prisma.user.update({
            where: {
                id,
            },

            data: {
                ...UserMapper.toObject(dto.entity),
                role: {
                    connectOrCreate: {
                        where: { code: roleCode },
                        create: {
                            code: roleCode,
                            name: roleCode,
                        },
                    },
                },
            },

            select: AuthQueryBuilder.userAuthSelect(),
        });

        return UserMapper.toEntity(result);
    }

    async updateUser(dto: UpdateUserRequestDTO): Promise<UserEntity> {
        return this.update(dto);
    }

    async delete(dto: SoftDeleteUserRequestDTO): Promise<void> {
        await prisma.user.delete({
            where: {
                id: dto.id,
            },
        });
    }

    async softDeleteUser(dto: SoftDeleteUserRequestDTO): Promise<void> {
        await this.delete(dto);
    }

    /* =====================================================
   PASSWORD
  ===================================================== */

    async updatePassword(dto: UpdatePasswordRequestDTO): Promise<void> {
        await prisma.user.update({
            where: {
                id: dto.userId,
            },

            data: {
                password: dto.password,
            },
        });
    }

    async incrementFailedAttempts(dto: IncrementFailedAttemptsRequestDTO): Promise<void> {
        await prisma.user.update({
            where: {
                id: dto.userId,
            },

            data: {
                failedAttempts: {
                    increment: 1,
                },
            },
        });
    }

    async resetFailedAttempts(dto: ResetFailedAttemptsRequestDTO): Promise<void> {
        await prisma.user.update({
            where: {
                id: dto.userId,
            },

            data: {
                failedAttempts: 0,
                lockUntil: null,
            },
        });
    }

    async lockAccount(dto: LockAccountRequestDTO): Promise<void> {
        await prisma.user.update({
            where: {
                id: dto.userId,
            },

            data: {
                lockUntil: dto.until,
            },
        });
    }

    /* =====================================================
   RESET PASSWORD
  ===================================================== */

    async createResetToken(dto: CreateResetTokenRequestDTO): Promise<void> {
        await prisma.user.update({
            where: {
                id: dto.userId,
            },

            data: {
                resetToken: dto.token,

                resetTokenExpires: dto.expiresAt,
            },
        });
    }

    async findByResetToken(dto: FindByResetTokenRequestDTO): Promise<UserEntity | null> {
        const result: UserAuthPayload | null = await prisma.user.findFirst({
            where: {
                resetToken: dto.token,
            },

            select: AuthQueryBuilder.userAuthSelect(),
        });

        return result ? UserMapper.toEntity(result) : null;
    }

    async clearResetToken(dto: ClearResetTokenRequestDTO): Promise<void> {
        await prisma.user.update({
            where: {
                id: dto.userId,
            },

            data: {
                resetToken: null,

                resetTokenExpires: null,
            },
        });
    }

    /* =====================================================
   EMAIL VERIFICATION
  ===================================================== */

    async createVerificationToken(dto: CreateVerificationTokenRequestDTO): Promise<void> {
        await prisma.user.update({
            where: {
                id: dto.userId,
            },

            data: {
                verifyToken: dto.token,

                verifyTokenExpires: dto.expiresAt,
            },
        });
    }

    async findByVerificationToken(
        dto: FindByVerificationTokenRequestDTO
    ): Promise<UserEntity | null> {
        const result: UserAuthPayload | null = await prisma.user.findFirst({
            where: {
                verifyToken: dto.token,
            },

            select: AuthQueryBuilder.userAuthSelect(),
        });

        return result ? UserMapper.toEntity(result) : null;
    }

    async verifyUserEmail(dto: VerifyUserEmailRequestDTO): Promise<void> {
        await prisma.user.update({
            where: {
                id: dto.userId,
            },

            data: {
                emailVerified: new Date(),

                verifyToken: null,

                verifyTokenExpires: null,
            },
        });
    }

    /* =====================================================
   SESSION
  ===================================================== */

    async createSession(dto: CreateSessionRequestDTO): Promise<SessionEntity> {
        const result: SessionPayload = await prisma.session.create({
            data: SessionMapper.toObject(dto.entity),

            select: AuthQueryBuilder.sessionSelect(),
        });

        return SessionMapper.toEntity(result);
    }

    async findSessionByToken(dto: FindSessionByTokenRequestDTO): Promise<SessionEntity | null> {
        const result: SessionPayload | null = await prisma.session.findFirst({
            where: {
                sessionToken: dto.token,
            },

            select: AuthQueryBuilder.sessionSelect(),
        });

        return result ? SessionMapper.toEntity(result) : null;
    }

    async findUserSessions(dto: FindUserSessionsRequestDTO): Promise<ReadonlyArray<SessionEntity>> {
        const result: SessionPayload[] = await prisma.session.findMany({
            where: {
                userId: dto.userId,
            },

            select: AuthQueryBuilder.sessionSelect(),
        });

        return result.map((item: SessionPayload) => SessionMapper.toEntity(item));
    }

    async revokeSession(dto: RevokeSessionRequestDTO): Promise<void> {
        await prisma.session.delete({
            where: {
                id: dto.sessionId,
            },
        });
    }

    async revokeAllSessions(dto: RevokeAllSessionsRequestDTO): Promise<void> {
        await prisma.session.deleteMany({
            where: {
                userId: dto.userId,
            },
        });
    }

    /* =====================================================
   ACCOUNT
  ===================================================== */

    async createAccount(_dto: CreateAccountRequestDTO): Promise<AccountEntity> {
        throw new AppError(
            "Model Account belum tersedia di skema database",
            501,
            "NOT_IMPLEMENTED"
        );
    }

    async findAccountByProvider(
        _dto: FindAccountByProviderRequestDTO
    ): Promise<AccountEntity | null> {
        return null;
    }

    /* =====================================================
   VERIFICATION REQUEST
  ===================================================== */

    async createVerificationRequest(
        dto: CreateVerificationRequestRequestDTO
    ): Promise<VerificationRequestEntity> {
        const result: VerificationRequestPayload = await prisma.verificationRequest.create({
            data: VerificationRequestMapper.toObject(dto.entity),

            select: AuthQueryBuilder.verificationRequestSelect(),
        });

        return VerificationRequestMapper.toEntity(result);
    }

    async findVerificationRequest(
        dto: FindVerificationRequestRequestDTO
    ): Promise<VerificationRequestEntity | null> {
        const result: VerificationRequestPayload | null =
            await prisma.verificationRequest.findFirst({
                where: {
                    token: dto.token,
                },

                select: AuthQueryBuilder.verificationRequestSelect(),
            });

        return result ? VerificationRequestMapper.toEntity(result) : null;
    }

    /* =====================================================
   CUSTOMER PROFILE
  ===================================================== */

    async createCustomerProfile(
        dto: CreateCustomerProfileRequestDTO
    ): Promise<CustomerProfileEntity> {
        const result: CustomerProfilePayload = await prisma.customerProfile.create({
            data: CustomerProfileMapper.toObject(dto.entity),

            select: AuthQueryBuilder.customerProfileSelect(),
        });

        return CustomerProfileMapper.toEntity(result);
    }

    async updateCustomerProfile(
        dto: UpdateCustomerProfileRequestDTO
    ): Promise<CustomerProfileEntity> {
        const id = dto.entity.getId();

        if (!id) {
            throw new Error("Customer profile id is required");
        }

        const result: CustomerProfilePayload = await prisma.customerProfile.update({
            where: {
                id,
            },

            data: CustomerProfileMapper.toObject(dto.entity),

            select: AuthQueryBuilder.customerProfileSelect(),
        });

        return CustomerProfileMapper.toEntity(result);
    }

    async findCustomerProfileByUserId(
        dto: FindCustomerProfileByUserIdRequestDTO
    ): Promise<CustomerProfileEntity | null> {
        const result: CustomerProfilePayload | null = await prisma.customerProfile.findFirst({
            where: {
                userId: dto.userId,
            },

            select: AuthQueryBuilder.customerProfileSelect(),
        });

        return result ? CustomerProfileMapper.toEntity(result) : null;
    }
}
