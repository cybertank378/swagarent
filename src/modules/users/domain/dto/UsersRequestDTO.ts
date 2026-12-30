// Files: src/modules/users/domain/dto/UsersRequestDTO.ts

import type { AppRole } from "@/security/rbacConfig";

export interface ListUsersFilterDTO {
    role?: AppRole;
    search?: string;
}

export interface UpdateUserPayload {
    role?: AppRole;
    isActive?: boolean;
}
