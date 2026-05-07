//Files: src/modules/auth/domain/interfaces/AuthServiceInterface.ts

import { Result } from "@/core/base/Result";

import {
    ChangePasswordRequestDTO,
    CurrentUserRequestDTO,
    ForgotPasswordRequestDTO,
    GetUserSessionsRequestDTO,
    LoginRequestDTO,
    LogoutRequestDTO,
    RefreshTokenRequestDTO,
    RegisterRequestDTO,
    ResendVerificationEmailRequestDTO,
    ResetPasswordRequestDTO,
    UpdateProfileRequestDTO,
    VerifyEmailRequestDTO,
} from "@/modules/auth/domain/dto/AuthRequestDTO";

import {
    ChangePasswordResponseDTO,
    CurrentUserResponseDTO,
    CustomerProfileResponseDTO,
    ForgotPasswordResponseDTO,
    GetUserSessionsResponseDTO,
    LoginResponseDTO,
    LogoutResponseDTO,
    RefreshTokenResponseDTO,
    RegisterResponseDTO,
    ResendVerificationEmailResponseDTO,
    ResetPasswordResponseDTO,
    UpdateCustomerProfileResponseDTO,
    UpdateProfileResponseDTO,
    VerifyEmailResponseDTO,
} from "@/modules/auth/domain/dto/AuthResponseDTO";

import {
    FindCustomerProfileByUserIdRequestDTO,
    UpdateCustomerProfileRequestDTO,
} from "@/modules/auth/domain/dto/AuthRepositoryRequestDTO";

export interface AuthServiceInterface {
    login(
        dto: LoginRequestDTO
    ): Promise<Result<LoginResponseDTO>>;

    register(
        dto: RegisterRequestDTO
    ): Promise<Result<RegisterResponseDTO>>;

    logout(
        dto: LogoutRequestDTO
    ): Promise<Result<LogoutResponseDTO>>;

    forgotPassword(
        dto: ForgotPasswordRequestDTO
    ): Promise<Result<ForgotPasswordResponseDTO>>;

    resetPassword(
        dto: ResetPasswordRequestDTO
    ): Promise<Result<ResetPasswordResponseDTO>>;

    verifyEmail(
        dto: VerifyEmailRequestDTO
    ): Promise<Result<VerifyEmailResponseDTO>>;

    refreshToken(
        dto: RefreshTokenRequestDTO
    ): Promise<Result<RefreshTokenResponseDTO>>;

    changePassword(
        dto: ChangePasswordRequestDTO
    ): Promise<Result<ChangePasswordResponseDTO>>;

    resendVerificationEmail(
        dto: ResendVerificationEmailRequestDTO
    ): Promise<Result<ResendVerificationEmailResponseDTO>>;

    currentUser(
        dto: CurrentUserRequestDTO
    ): Promise<Result<CurrentUserResponseDTO>>;

    updateProfile(
        dto: UpdateProfileRequestDTO
    ): Promise<Result<UpdateProfileResponseDTO>>;

    getUserSessions(
        dto: GetUserSessionsRequestDTO
    ): Promise<Result<GetUserSessionsResponseDTO>>;

    updateCustomerProfile(
        dto: UpdateCustomerProfileRequestDTO
    ): Promise<Result<UpdateCustomerProfileResponseDTO>>;

    getCustomerProfile(
        dto: FindCustomerProfileByUserIdRequestDTO
    ): Promise<Result<CustomerProfileResponseDTO | null>>;
}