// Files: src/app/api/roles/_factory.ts

import { RoleService } from "@/modules/role/application/services/RoleService";
import { RoleController } from "@/modules/role/infrastructure/http/RoleController";
import { RoleRepository } from "@/modules/role/infrastructure/repo/RoleRepository";

export function buildRoleController(): RoleController {
    const repo = new RoleRepository();
    const service = new RoleService(repo);
    return new RoleController(service);
}
