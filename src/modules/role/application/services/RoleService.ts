// Files: src/modules/role/application/services/RoleService.ts

import type {
    CreatePermissionRequestDTO,
    CreateRoleRequestDTO,
    PermissionResponseDTO,
    RoleResponseDTO,
    UpdatePermissionRequestDTO,
    UpdateRoleRequestDTO,
} from "@/modules/role/domain/dto/RoleDTO";
import type { RoleRepository } from "@/modules/role/infrastructure/repo/RoleRepository";

const PROTECTED_ROLE_CODES = new Set(["ADMIN", "CUSTOMER"]);

export class RoleService {
    constructor(private readonly repo: RoleRepository) {}

    async findAllRoles(): Promise<RoleResponseDTO[]> {
        return this.repo.findAllRoles();
    }

    async findRoleById(id: string): Promise<RoleResponseDTO | null> {
        return this.repo.findRoleById(id);
    }

    async createRole(payload: CreateRoleRequestDTO): Promise<RoleResponseDTO> {
        const existing = await this.repo.findRoleByCode(payload.code);
        if (existing) {
            throw new Error(`Kode role "${payload.code}" sudah digunakan`);
        }
        return this.repo.createRole(payload);
    }

    async updateRole(id: string, payload: UpdateRoleRequestDTO): Promise<RoleResponseDTO> {
        const existing = await this.repo.findRoleById(id);
        if (!existing) {
            throw new Error("Role tidak ditemukan");
        }
        return this.repo.updateRole(id, payload);
    }

    async deleteRole(id: string): Promise<void> {
        const existing = await this.repo.findRoleById(id);
        if (!existing) {
            throw new Error("Role tidak ditemukan");
        }
        if (PROTECTED_ROLE_CODES.has(existing.code)) {
            throw new Error(`Role sistem "${existing.code}" tidak dapat dihapus`);
        }
        if (existing.userCount > 0) {
            throw new Error(
                `Role "${existing.code}" masih digunakan oleh ${existing.userCount} pengguna`
            );
        }
        await this.repo.deleteRole(id);
    }

    async findAllPermissions(): Promise<PermissionResponseDTO[]> {
        return this.repo.findAllPermissions();
    }

    async findPermissionById(id: string): Promise<PermissionResponseDTO | null> {
        return this.repo.findPermissionById(id);
    }

    async createPermission(payload: CreatePermissionRequestDTO): Promise<PermissionResponseDTO> {
        const existing = await this.repo.findPermissionByCode(payload.code);
        if (existing) {
            throw new Error(`Kode permission "${payload.code}" sudah digunakan`);
        }
        return this.repo.createPermission(payload);
    }

    async updatePermission(
        id: string,
        payload: UpdatePermissionRequestDTO
    ): Promise<PermissionResponseDTO> {
        const existing = await this.repo.findPermissionById(id);
        if (!existing) {
            throw new Error("Permission tidak ditemukan");
        }
        return this.repo.updatePermission(id, payload);
    }

    async deletePermission(id: string): Promise<void> {
        const existing = await this.repo.findPermissionById(id);
        if (!existing) {
            throw new Error("Permission tidak ditemukan");
        }
        await this.repo.deletePermission(id);
    }
}
