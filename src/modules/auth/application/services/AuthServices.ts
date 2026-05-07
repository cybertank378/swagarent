//Files: src/modules/auth/application/services/AuthServices.ts

import { BaseService } from "@/core/base/BaseService";

import { Result } from "@/core/base/Result";

import { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";

import { HashInterface } from "@/modules/auth/domain/interfaces/HashInterfaces";

import { JwtInterface } from "@/modules/auth/domain/interfaces/JwtInterfaces";

import { CookieInterface } from "@/modules/auth/domain/interfaces/CookieInterfaces";

import { MailInterface } from "@/modules/auth/domain/interfaces/MailInterfaces";


import {
  LoginRequestDTO,
  RegisterRequestDTO,
  LogoutRequestDTO,
  ForgotPasswordRequestDTO,
  ResetPasswordRequestDTO,
  VerifyEmailRequestDTO,
  RefreshTokenRequestDTO,
  CurrentUserRequestDTO,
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
  RevokeSessionResponseDTO,
} from "@/modules/auth/domain/dto/AuthResponseDTO";

import {
  RevokeSessionRequestDTO,
} from "@/modules/auth/domain/dto/AuthRepositoryRequestDTO";
import {LoginUseCase} from "@/modules/auth/application/usecases/LoginUseCase";
import {RegisterUseCase} from "@/modules/auth/application/usecases/RegisterUseCase";
import {LogoutUseCase} from "@/modules/auth/application/usecases/LogoutUseCase";
import {ForgotPasswordUseCase} from "@/modules/auth/application/usecases/ForgotPasswordUseCase";
import {ResetPasswordUseCase} from "@/modules/auth/application/usecases/ResetPasswordUseCase";
import {VerifyEmailUseCase} from "@/modules/auth/application/usecases/VerifyEmailUseCase";
import {RefreshTokenUseCase} from "@/modules/auth/application/usecases/RefreshTokenUseCase";
import {CurrentUserUseCase} from "@/modules/auth/application/usecases/CurrentUserUseCase";
import {RevokeSessionUseCase} from "@/modules/auth/application/usecases/RevokeSessionUseCase";

export class AuthService extends BaseService {
  private readonly loginUseCase: LoginUseCase;
  private readonly registerUseCase: RegisterUseCase;
  private readonly logoutUseCase: LogoutUseCase;
  private readonly forgotPasswordUseCase: ForgotPasswordUseCase;
  private readonly resetPasswordUseCase: ResetPasswordUseCase;
  private readonly verifyEmailUseCase: VerifyEmailUseCase;
  private readonly refreshTokenUseCase: RefreshTokenUseCase;
  private readonly currentUserUseCase: CurrentUserUseCase;
  private readonly revokeSessionUseCase: RevokeSessionUseCase;

  constructor(
      repo: AuthRepositoryInterface,
      hashService: HashInterface,
      jwtService: JwtInterface,
      cookieService: CookieInterface,
      mailService: MailInterface,
  ) {
    super();

    this.loginUseCase =
        new LoginUseCase(
            repo,
            hashService,
            jwtService,
            cookieService,
        );

    this.registerUseCase =
        new RegisterUseCase(
            repo,
            hashService,
            mailService,
        );

    this.logoutUseCase =
        new LogoutUseCase(
            repo,
            cookieService,
        );

    this.forgotPasswordUseCase =
        new ForgotPasswordUseCase(
            repo,
            mailService,
        );

    this.resetPasswordUseCase =
        new ResetPasswordUseCase(
            repo,
            hashService,
        );

    this.verifyEmailUseCase =
        new VerifyEmailUseCase(
            repo,
        );

    this.refreshTokenUseCase =
        new RefreshTokenUseCase(
            jwtService,
        );

    this.currentUserUseCase =
        new CurrentUserUseCase(
            jwtService,
            repo,
        );

    this.revokeSessionUseCase =
        new RevokeSessionUseCase(
            repo,
        );
  }

  /* =====================================================
   LOGIN
  ===================================================== */

  login(
      request: LoginRequestDTO,
  ): Promise<
      Result<LoginResponseDTO>
  > {
    return this.execute(() =>
        this.loginUseCase.execute(
            request,
        ),
    );
  }

  /* =====================================================
   REGISTER
  ===================================================== */

  register(
      request: RegisterRequestDTO,
  ): Promise<
      Result<RegisterResponseDTO>
  > {
    return this.execute(() =>
        this.registerUseCase.execute(
            request,
        ),
    );
  }

  /* =====================================================
   LOGOUT
  ===================================================== */

  logout(
      request: LogoutRequestDTO,
  ): Promise<
      Result<LogoutResponseDTO>
  > {
    return this.execute(() =>
        this.logoutUseCase.execute(
            request,
        ),
    );
  }

  /* =====================================================
   FORGOT PASSWORD
  ===================================================== */

  forgotPassword(
      request: ForgotPasswordRequestDTO,
  ): Promise<
      Result<ForgotPasswordResponseDTO>
  > {
    return this.execute(() =>
        this.forgotPasswordUseCase.execute(
            request,
        ),
    );
  }

  /* =====================================================
   RESET PASSWORD
  ===================================================== */

  resetPassword(
      request: ResetPasswordRequestDTO,
  ): Promise<
      Result<ResetPasswordResponseDTO>
  > {
    return this.execute(() =>
        this.resetPasswordUseCase.execute(
            request,
        ),
    );
  }

  /* =====================================================
   VERIFY EMAIL
  ===================================================== */

  verifyEmail(
      request: VerifyEmailRequestDTO,
  ): Promise<
      Result<VerifyEmailResponseDTO>
  > {
    return this.execute(() =>
        this.verifyEmailUseCase.execute(
            request,
        ),
    );
  }

  /* =====================================================
   REFRESH TOKEN
  ===================================================== */

  refreshToken(
      request: RefreshTokenRequestDTO,
  ): Promise<
      Result<RefreshTokenResponseDTO>
  > {
    return this.execute(() =>
        this.refreshTokenUseCase.execute(
            request,
        ),
    );
  }

  /* =====================================================
   CURRENT USER
  ===================================================== */

  currentUser(
      request: CurrentUserRequestDTO,
  ): Promise<
      Result<CurrentUserResponseDTO>
  > {
    return this.execute(() =>
        this.currentUserUseCase.execute(
            request,
        ),
    );
  }

  /* =====================================================
   REVOKE SESSION
  ===================================================== */

  revokeSession(
      request: RevokeSessionRequestDTO,
  ): Promise<
      Result<RevokeSessionResponseDTO>
  > {
    return this.execute(() =>
        this.revokeSessionUseCase.execute(
            request,
        ),
    );
  }
}