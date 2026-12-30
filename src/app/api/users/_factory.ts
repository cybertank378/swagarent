// Files: src/app/api/users/_factory.ts

import { UsersController } from "@/modules/users/infrastructure/http/UsersController";
import { UsersRepository } from "@/modules/users/infrastructure/repo/UsersRepository";

export function buildUsersController(): UsersController {
    const repository = new UsersRepository();
    return new UsersController(repository);
}
