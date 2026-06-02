// Files: src/core/base/BaseUseCase.ts

import { Result } from "@/core/base/Result";
import { AppError } from "@/core/errors/AppError";
import { Logger } from "@/core/logger/Logger";

export abstract class BaseUseCase<Request, Response> {
    async execute(request: Request): Promise<Result<Response>> {
        try {
            const result = await this.handle(request);

            // Jika handle mengembalikan Result langsung
            if (result instanceof Result) {
                return result;
            }

            // Jika handle mengembalikan data biasa
            return Result.ok(result);
        } catch (error: unknown) {
            Logger.error("UseCase Error", {
                useCase: this.constructor.name,
                error,
                request,
            });

            /**
             * 🔥 FIX: Normalize error ke AppError
             */
            if (error instanceof AppError) {
                return Result.fail(error);
            }

            if (error instanceof Error) {
                return Result.fail(new AppError(error.message, 500, "USECASE_ERROR"));
            }

            return Result.fail(new AppError("Unexpected error", 500, "UNKNOWN_ERROR"));
        }
    }

    protected abstract handle(request: Request): Promise<Response | Result<Response>>;
}
