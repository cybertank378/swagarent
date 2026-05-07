//Files: src/modules/auth/application/usecases/LoginUseCase.ts

import { randomUUID } from "crypto";

import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AppError } from "@/core/errors/AppError";

import { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";

import { HashInterface } from "@/modules/auth/domain/interfaces/HashInterfaces";

import { JwtInterface } from "@/modules/auth/domain/interfaces/JwtInterfaces";

import { CookieInterface } from "@/modules/auth/domain/interfaces/CookieInterfaces";

import {
    LoginRequestDTO,
} from "@/modules/auth/domain/dto/AuthRequestDTO";

import {
    LoginResponseDTO,
} from "@/modules/auth/domain/dto/AuthResponseDTO";

import { SessionEntity } from "@/modules/auth/domain/entity/SessionEntity";

export class LoginUseCase extends BaseUseCase<
    LoginRequestDTO,
    LoginResponseDTO
> {
    constructor(
        private readonly repo: AuthRepositoryInterface,

        private readonly hashService: HashInterface,

        private readonly jwtService: JwtInterface,

        private readonly cookieService: CookieInterface,
    ) {
        super();
    }

    protected async handle(
        request: LoginRequestDTO,
    ): Promise<LoginResponseDTO> {
        const user =
            await this.repo.findByEmail({
                email: request.email,
            });

        if (!user) {
            throw new AppError(
                "Email atau password salah",
                401,
                "INVALID_CREDENTIALS",
            );
        }

        const validPassword =
            await this.hashService.compare(
                request.password,
                user.getPassword(),
            );

        if (!validPassword) {
            await this.repo.incrementFailedAttempts({
                userId: user.getId(),
            });

            throw new AppError(
                "Email atau password salah",
                401,
                "INVALID_CREDENTIALS",
            );
        }

        await this.repo.resetFailedAttempts({
            userId: user.getId(),
        });

        const accessToken =
            await this.jwtService.generateAccessToken({
                sub: user.getId(),
                email: user.getEmail(),
                role: user.getRole(),
            });

        const refreshToken =
            await this.jwtService.generateRefreshToken({
                sub: user.getId(),
                email: user.getEmail(),
                role: user.getRole(),
            });

        const session =
            new SessionEntity({
                userId: user.getId(),

                sessionToken:
                    randomUUID(),

                accessToken,

                expires: new Date(
                    Date.now() +
                    7 *
                    24 *
                    60 *
                    60 *
                    1000,
                ),
            });

        await this.repo.createSession({
            entity: session,
        });

        await this.cookieService.set(
            "refresh_token",
            refreshToken,
            {
                httpOnly: true,
                secure: true,
                sameSite: "strict",
                path: "/",
                maxAge:
                    60 *
                    60 *
                    24 *
                    7,
            },
        );

        return {
            user: {
                id: user.getId(),

                name:
                    user.getName(),

                email:
                    user.getEmail(),

                role:
                    user.getRole(),

                image:
                    user.getImage(),

                emailVerified:
                    user.getEmailVerified(),

                createdAt:
                    user.getCreatedAt(),

                updatedAt:
                    user.getUpdatedAt(),
            },

            token: {
                accessToken,

                refreshToken,

                expiresIn:
                    60 * 60 * 24 * 7,

                tokenType:
                    "Bearer",
            },
        };
    }
}