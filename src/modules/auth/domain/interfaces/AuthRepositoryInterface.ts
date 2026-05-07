//Files: src/modules/auth/domain/interfaces/AuthRepositoryInterface.ts
import {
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

import { UserEntity } from "@/modules/auth/domain/entity/UserEntity";
import { SessionEntity } from "@/modules/auth/domain/entity/SessionEntity";
import { AccountEntity } from "@/modules/auth/domain/entity/AccountEntity";
import { CustomerProfileEntity } from "@/modules/auth/domain/entity/CustomerProfileEntity";
import { VerificationRequestEntity } from "@/modules/auth/domain/entity/VerificationRequestEntity";

export interface AuthRepositoryInterface {
  /* =====================================================
   USER
  ===================================================== */

  findAll(): Promise<ReadonlyArray<UserEntity>>;

  findById(
      dto: FindUserByIdRequestDTO
  ): Promise<UserEntity | null>;

  findByEmail(
      dto: FindUserByEmailRequestDTO
  ): Promise<UserEntity | null>;

  createUser(
      dto: CreateUserRequestDTO
  ): Promise<UserEntity>;

  updateUser(
      dto: UpdateUserRequestDTO
  ): Promise<UserEntity>;

  softDeleteUser(
      dto: SoftDeleteUserRequestDTO
  ): Promise<void>;

  /* =====================================================
   PASSWORD
  ===================================================== */

  updatePassword(
      dto: UpdatePasswordRequestDTO
  ): Promise<void>;

  incrementFailedAttempts(
      dto: IncrementFailedAttemptsRequestDTO
  ): Promise<void>;

  resetFailedAttempts(
      dto: ResetFailedAttemptsRequestDTO
  ): Promise<void>;

  lockAccount(
      dto: LockAccountRequestDTO
  ): Promise<void>;

  /* =====================================================
   RESET PASSWORD
  ===================================================== */

  createResetToken(
      dto: CreateResetTokenRequestDTO
  ): Promise<void>;

  findByResetToken(
      dto: FindByResetTokenRequestDTO
  ): Promise<UserEntity | null>;

  clearResetToken(
      dto: ClearResetTokenRequestDTO
  ): Promise<void>;

  /* =====================================================
   EMAIL VERIFICATION
  ===================================================== */

  createVerificationToken(
      dto: CreateVerificationTokenRequestDTO
  ): Promise<void>;

  findByVerificationToken(
      dto: FindByVerificationTokenRequestDTO
  ): Promise<UserEntity | null>;

  verifyUserEmail(
      dto: VerifyUserEmailRequestDTO
  ): Promise<void>;

  /* =====================================================
   SESSION
  ===================================================== */

  createSession(
      dto: CreateSessionRequestDTO
  ): Promise<SessionEntity>;

  findSessionByToken(
      dto: FindSessionByTokenRequestDTO
  ): Promise<SessionEntity | null>;

  findUserSessions(
      dto: FindUserSessionsRequestDTO
  ): Promise<ReadonlyArray<SessionEntity>>;

  revokeSession(
      dto: RevokeSessionRequestDTO
  ): Promise<void>;

  revokeAllSessions(
      dto: RevokeAllSessionsRequestDTO
  ): Promise<void>;

  /* =====================================================
   ACCOUNT
  ===================================================== */

  createAccount(
      dto: CreateAccountRequestDTO
  ): Promise<AccountEntity>;

  findAccountByProvider(
      dto: FindAccountByProviderRequestDTO
  ): Promise<AccountEntity | null>;

  /* =====================================================
   VERIFICATION REQUEST
  ===================================================== */

  createVerificationRequest(
      dto: CreateVerificationRequestRequestDTO
  ): Promise<VerificationRequestEntity>;

  findVerificationRequest(
      dto: FindVerificationRequestRequestDTO
  ): Promise<VerificationRequestEntity | null>;

  /* =====================================================
   CUSTOMER PROFILE
  ===================================================== */

  createCustomerProfile(
      dto: CreateCustomerProfileRequestDTO
  ): Promise<CustomerProfileEntity>;

  updateCustomerProfile(
      dto: UpdateCustomerProfileRequestDTO
  ): Promise<CustomerProfileEntity>;

  findCustomerProfileByUserId(
      dto: FindCustomerProfileByUserIdRequestDTO
  ): Promise<CustomerProfileEntity | null>;
}