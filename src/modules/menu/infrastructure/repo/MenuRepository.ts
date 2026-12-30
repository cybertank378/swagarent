// Files: src/modules/menu/infrastructure/repo/MenuRepository.ts

import { prisma } from "@/libs/prisma";
import type {
    CreateMenuRequestDTO,
    MenuResponseDTO,
    UpdateMenuRequestDTO,
} from "@/modules/menu/domain/dto/MenuDTO";

type MenuWithRelations = {
    id: string;
    code: string;
    label: string;
    path: string;
    icon: string | null;
    parentId: string | null;
    sortOrder: number;
    createdAt: Date;
    updatedAt: Date;
    parent: { label: string } | null;
    _count: { children: number };
    menuPermissions: Array<{
        permissionId: string;
        permission: { code: string };
    }>;
};

const MENU_INCLUDE = {
    parent: { select: { label: true } },
    _count: { select: { children: true } },
    menuPermissions: {
        select: {
            permissionId: true,
            permission: { select: { code: true } },
        },
    },
} as const;

function mapMenu(row: MenuWithRelations): MenuResponseDTO {
    return {
        id: row.id,
        code: row.code,
        label: row.label,
        path: row.path,
        icon: row.icon,
        parentId: row.parentId,
        parentLabel: row.parent?.label ?? null,
        sortOrder: row.sortOrder,
        childCount: row._count.children,
        permissionIds: row.menuPermissions.map((mp) => mp.permissionId),
        permissionCodes: row.menuPermissions.map((mp) => mp.permission.code),
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
    };
}

export class MenuRepository {
    async findAll(): Promise<MenuResponseDTO[]> {
        const rows = await prisma.menu.findMany({
            include: MENU_INCLUDE,
            orderBy: [{ sortOrder: "asc" }, { label: "asc" }],
        });
        return rows.map(mapMenu);
    }

    async findById(id: string): Promise<MenuResponseDTO | null> {
        const row = await prisma.menu.findUnique({
            where: { id },
            include: MENU_INCLUDE,
        });
        return row ? mapMenu(row) : null;
    }

    async findByCode(code: string): Promise<MenuResponseDTO | null> {
        const row = await prisma.menu.findUnique({
            where: { code },
            include: MENU_INCLUDE,
        });
        return row ? mapMenu(row) : null;
    }

    async create(payload: CreateMenuRequestDTO): Promise<MenuResponseDTO> {
        const uniquePermissionIds = Array.from(new Set(payload.permissionIds ?? []));
        const row = await prisma.menu.create({
            data: {
                code: payload.code,
                label: payload.label,
                path: payload.path,
                icon: payload.icon ?? null,
                parentId: payload.parentId ?? null,
                sortOrder: payload.sortOrder ?? 0,
                menuPermissions:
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
            include: MENU_INCLUDE,
        });
        return mapMenu(row);
    }

    async update(id: string, payload: UpdateMenuRequestDTO): Promise<MenuResponseDTO> {
        const row = await prisma.$transaction(async (tx) => {
            if (payload.permissionIds !== undefined) {
                const uniquePermissionIds = Array.from(new Set(payload.permissionIds));
                await tx.menuPermission.deleteMany({ where: { menuId: id } });
                if (uniquePermissionIds.length > 0) {
                    await tx.menuPermission.createMany({
                        data: uniquePermissionIds.map((permissionId) => ({
                            menuId: id,
                            permissionId,
                        })),
                        skipDuplicates: true,
                    });
                }
            }

            return tx.menu.update({
                where: { id },
                data: {
                    label: payload.label,
                    path: payload.path,
                    icon: payload.icon,
                    parentId: payload.parentId,
                    sortOrder: payload.sortOrder,
                },
                include: MENU_INCLUDE,
            });
        });
        return mapMenu(row);
    }

    async delete(id: string): Promise<void> {
        await prisma.menu.delete({ where: { id } });
    }
}
