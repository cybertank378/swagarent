// Files: src/modules/role/infrastructure/repo/RoleRepository.ts

import { prisma } from "@/libs/prisma";
import type {
    CreatePermissionRequestDTO,
    CreateRoleRequestDTO,
    PermissionResponseDTO,
    RoleResponseDTO,
    UpdatePermissionRequestDTO,
    UpdateRoleRequestDTO,
} from "@/modules/role/domain/dto/RoleDTO";

type RoleWithRelations = {
    id: string;
    code: string;
    name: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: { users: number };
    rolePermissions: Array<{
        permissionId: string;
        permission: { code: string };
    }>;
};

function mapRole(row: RoleWithRelations): RoleResponseDTO {
    return {
        id: row.id,
        code: row.code,
        name: row.name,
        description: row.description,
        userCount: row._count.users,
        permissionIds: row.rolePermissions.map((rp) => rp.permissionId),
        permissionCodes: row.rolePermissions.map((rp) => rp.permission.code),
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
    };
}

function mapPermission(row: {
    id: string;
    code: string;
    name: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
}): PermissionResponseDTO {
    return {
        id: row.id,
        code: row.code,
        name: row.name,
        description: row.description,
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
    };
}

const ROLE_INCLUDE = {
    _count: { select: { users: true } },
    rolePermissions: {
        select: {
            permissionId: true,
            permission: { select: { code: true } },
        },
    },
} as const;

export class RoleRepository {
    async findAllRoles(): Promise<RoleResponseDTO[]> {
        const rows = await prisma.role.findMany({
            include: ROLE_INCLUDE,
            orderBy: { code: "asc" },
        });
        return rows.map(mapRole);
    }

    async findRoleById(id: string): Promise<RoleResponseDTO | null> {
        const row = await prisma.role.findUnique({
            where: { id },
            include: ROLE_INCLUDE,
        });
        return row ? mapRole(row) : null;
    }

    async findRoleByCode(code: string): Promise<RoleResponseDTO | null> {
        const row = await prisma.role.findUnique({
            where: { code },
            include: ROLE_INCLUDE,
        });
        return row ? mapRole(row) : null;
    }

    async createRole(payload: CreateRoleRequestDTO): Promise<RoleResponseDTO> {
        const uniquePermissionIds = Array.from(new Set(payload.permissionIds ?? []));
        const row = await prisma.role.create({
            data: {
                code: payload.code,
                name: payload.name,
                description: payload.description ?? null,
                rolePermissions:
                    uniquePermissionIds.length > 0
                        ? {
                              createMany: {
                                  data: uniquePermissionIds.map((permissionId) => ({
                                      permissionId,
                                  })),
                                  skipDuplicates: true,
                              },
                          }
                        : undefined,
            },
            include: ROLE_INCLUDE,
        });
        return mapRole(row);
    }

    async updateRole(id: string, payload: UpdateRoleRequestDTO): Promise<RoleResponseDTO> {
        const row = await prisma.$transaction(async (tx) => {
            if (payload.permissionIds !== undefined) {
                const uniquePermissionIds = Array.from(new Set(payload.permissionIds));
                await tx.rolePermission.deleteMany({ where: { roleId: id } });
                if (uniquePermissionIds.length > 0) {
                    await tx.rolePermission.createMany({
                        data: uniquePermissionIds.map((permissionId) => ({
                            roleId: id,
                            permissionId,
                        })),
                        skipDuplicates: true,
                    });
                }
            }

            return tx.role.update({
                where: { id },
                data: {
                    name: payload.name,
                    description: payload.description,
                },
                include: ROLE_INCLUDE,
            });
        });

        return mapRole(row);
    }

    async deleteRole(id: string): Promise<void> {
        await prisma.role.delete({ where: { id } });
    }

    async findAllPermissions(): Promise<PermissionResponseDTO[]> {
        const rows = await prisma.permission.findMany({
            orderBy: { code: "asc" },
        });
        return rows.map(mapPermission);
    }

    async findPermissionById(id: string): Promise<PermissionResponseDTO | null> {
        const row = await prisma.permission.findUnique({ where: { id } });
        return row ? mapPermission(row) : null;
    }

    async findPermissionByCode(code: string): Promise<PermissionResponseDTO | null> {
        const row = await prisma.permission.findUnique({ where: { code } });
        return row ? mapPermission(row) : null;
    }

    async createPermission(payload: CreatePermissionRequestDTO): Promise<PermissionResponseDTO> {
        const row = await prisma.permission.create({
            data: {
                code: payload.code,
                name: payload.name,
                description: payload.description ?? null,
            },
        });
        return mapPermission(row);
    }

    async updatePermission(
        id: string,
        payload: UpdatePermissionRequestDTO
    ): Promise<PermissionResponseDTO> {
        const row = await prisma.permission.update({
            where: { id },
            data: {
                name: payload.name,
                description: payload.description,
            },
        });
        return mapPermission(row);
    }

    async deletePermission(id: string): Promise<void> {
        await prisma.permission.delete({ where: { id } });
    }
}
