// Files: src/modules/role/__tests__/RoleService.test.ts

import { describe, expect, it, vi } from "vitest";

import { RoleService } from "@/modules/role/application/services/RoleService";
import type { RoleResponseDTO } from "@/modules/role/domain/dto/RoleDTO";
import type { RoleRepository } from "@/modules/role/infrastructure/repo/RoleRepository";

function createRole(overrides: Partial<RoleResponseDTO> = {}): RoleResponseDTO {
    return {
        id: "role-1",
        code: "STAFF",
        name: "Staff",
        description: null,
        userCount: 0,
        permissionIds: [],
        permissionCodes: [],
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
        ...overrides,
    };
}

function mockRepo(overrides: Partial<RoleRepository> = {}): RoleRepository {
    return {
        findAllRoles: vi.fn(),
        findRoleById: vi.fn().mockResolvedValue(null),
        findRoleByCode: vi.fn().mockResolvedValue(null),
        createRole: vi.fn(),
        updateRole: vi.fn(),
        deleteRole: vi.fn(),
        findAllPermissions: vi.fn(),
        findPermissionById: vi.fn(),
        findPermissionByCode: vi.fn(),
        createPermission: vi.fn(),
        updatePermission: vi.fn(),
        deletePermission: vi.fn(),
        ...overrides,
    } as unknown as RoleRepository;
}

describe("RoleService", () => {
    it("menolak penghapusan role sistem ADMIN dan CUSTOMER", async () => {
        const repo = mockRepo({
            findRoleById: vi.fn().mockResolvedValue(createRole({ code: "ADMIN" })),
        });
        const service = new RoleService(repo);

        await expect(service.deleteRole("role-1")).rejects.toThrow("tidak dapat dihapus");
        expect(repo.deleteRole).not.toHaveBeenCalled();
    });

    it("menolak penghapusan role yang masih dipakai pengguna", async () => {
        const repo = mockRepo({
            findRoleById: vi.fn().mockResolvedValue(createRole({ code: "STAFF", userCount: 3 })),
        });
        const service = new RoleService(repo);

        await expect(service.deleteRole("role-1")).rejects.toThrow("masih digunakan");
        expect(repo.deleteRole).not.toHaveBeenCalled();
    });

    it("menolak pembuatan role dengan kode duplikat", async () => {
        const repo = mockRepo({
            findRoleByCode: vi.fn().mockResolvedValue(createRole({ code: "STAFF" })),
        });
        const service = new RoleService(repo);

        await expect(service.createRole({ code: "STAFF", name: "Staff Baru" })).rejects.toThrow(
            "sudah digunakan"
        );
    });
});
