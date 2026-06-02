//Files: src/modules/auth/application/usecases/CurrentUserUseCase.ts
import { BaseUseCase } from "@/core/base/BaseUseCase";

import { AppError } from "@/core/errors/AppError";
import type { CurrentUserRequestDTO } from "@/modules/auth/domain/dto/AuthRequestDTO";
import type { CurrentUserResponseDTO } from "@/modules/auth/domain/dto/AuthResponseDTO";
import type { AuthRepositoryInterface } from "@/modules/auth/domain/interfaces/AuthRepositoryInterface";
import type { JwtInterface } from "@/modules/auth/domain/interfaces/JwtInterfaces";

export class CurrentUserUseCase extends BaseUseCase<CurrentUserRequestDTO, CurrentUserResponseDTO> {
    constructor(
        private readonly jwtService: JwtInterface,

        private readonly repo: AuthRepositoryInterface
    ) {
        super();
    }

    protected async handle(request: CurrentUserRequestDTO): Promise<CurrentUserResponseDTO> {
        const decoded = await this.jwtService.verifyAccessToken(request.accessToken);

        const user = await this.repo.findById({
            id: decoded.payload.sub,
        });

        if (!user) {
            throw new AppError("User tidak ditemukan", 404, "USER_NOT_FOUND");
        }

        return {
            user: {
                id: user.getId(),

                name: user.getName(),

                email: user.getEmail(),

                role: user.getRole(),

                image: user.getImage(),

                emailVerified: user.getEmailVerified(),

                createdAt: user.getCreatedAt(),

                updatedAt: user.getUpdatedAt(),
            },
        };
    }
}
