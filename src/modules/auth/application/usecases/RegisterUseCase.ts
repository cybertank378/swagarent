//Files: src/modules/auth/application/usecases/RegisterUseCase.ts
import { randomUUID } from "crypto";

import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AppError } from "@/core/errors/AppError";

import { Role } from "@/libs/enums";

import { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";

import { HashInterface } from "@/modules/auth/domain/interfaces/HashInterfaces";

import { MailInterface } from "@/modules/auth/domain/interfaces/MailInterfaces";

import {
    RegisterRequestDTO,
} from "@/modules/auth/domain/dto/AuthRequestDTO";

import {
    RegisterResponseDTO,
} from "@/modules/auth/domain/dto/AuthResponseDTO";

import { UserEntity } from "@/modules/auth/domain/entity/UserEntity";

export class RegisterUseCase extends BaseUseCase<
    RegisterRequestDTO,
    RegisterResponseDTO
> {
    constructor(
        private readonly repo: AuthRepositoryInterface,

        private readonly hashService: HashInterface,

        private readonly mailService: MailInterface,
    ) {
        super();
    }

    protected async handle(
        request: RegisterRequestDTO,
    ): Promise<RegisterResponseDTO> {
        const existingUser =
            await this.repo.findByEmail({
                email: request.email,
            });

        if (existingUser) {
            throw new AppError(
                "Email sudah digunakan",
                409,
                "EMAIL_ALREADY_EXISTS",
            );
        }

        const hashedPassword =
            await this.hashService.hash(
                request.password,
            );

        const verifyToken =
            randomUUID();

        const user =
            new UserEntity({
                name: request.name,

                email: request.email,

                password:
                hashedPassword,

                role: Role.CUSTOMER,

                verifyToken,

                verifyTokenExpires:
                    new Date(
                        Date.now() +
                        1000 *
                        60 *
                        60 *
                        24,
                    ),
            });

        const createdUser =
            await this.repo.createUser({
                entity: user,
            });

        await this.mailService.sendVerificationMail(
            {
                email:
                    createdUser.getEmail(),

                token:
                verifyToken,
            },
        );

        return {
            user: {
                id:
                    createdUser.getId(),

                name:
                    createdUser.getName(),

                email:
                    createdUser.getEmail(),

                role:
                    createdUser.getRole(),

                image:
                    createdUser.getImage(),

                emailVerified:
                    createdUser.getEmailVerified(),

                createdAt:
                    createdUser.getCreatedAt(),

                updatedAt:
                    createdUser.getUpdatedAt(),
            },

            message:
                "Registrasi berhasil",
        };
    }
}