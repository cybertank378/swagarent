// Files: src/modules/menu/domain/dto/MenuDTO.ts

export interface MenuResponseDTO {
    id: string;
    code: string;
    label: string;
    path: string;
    icon: string | null;
    parentId: string | null;
    parentLabel: string | null;
    sortOrder: number;
    childCount: number;
    permissionIds: string[];
    permissionCodes: string[];
    createdAt: string;
    updatedAt: string;
}

export interface CreateMenuRequestDTO {
    code: string;
    label: string;
    path: string;
    icon?: string | null;
    parentId?: string | null;
    sortOrder?: number;
    permissionIds?: string[];
}

export interface UpdateMenuRequestDTO {
    label?: string;
    path?: string;
    icon?: string | null;
    parentId?: string | null;
    sortOrder?: number;
    permissionIds?: string[];
}
