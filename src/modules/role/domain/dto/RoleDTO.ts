// Files: src/modules/role/domain/dto/RoleDTO.ts

export interface PermissionResponseDTO {
    id: string;
    code: string;
    name: string;
    description: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface RoleResponseDTO {
    id: string;
    code: string;
    name: string;
    description: string | null;
    userCount: number;
    permissionIds: string[];
    permissionCodes: string[];
    createdAt: string;
    updatedAt: string;
}

export interface CreateRoleRequestDTO {
    code: string;
    name: string;
    description?: string | null;
    permissionIds?: string[];
}

export interface UpdateRoleRequestDTO {
    name?: string;
    description?: string | null;
    permissionIds?: string[];
}

export interface CreatePermissionRequestDTO {
    code: string;
    name: string;
    description?: string | null;
}

export interface UpdatePermissionRequestDTO {
    name?: string;
    description?: string | null;
}
