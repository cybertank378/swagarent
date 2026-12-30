// Files: src/modules/menu/__tests__/MenuService.test.ts

import { describe, expect, it, vi } from "vitest";

import { MenuService } from "@/modules/menu/application/services/MenuService";
import type { MenuResponseDTO } from "@/modules/menu/domain/dto/MenuDTO";
import type { MenuRepository } from "@/modules/menu/infrastructure/repo/MenuRepository";

function createMenu(overrides: Partial<MenuResponseDTO> = {}): MenuResponseDTO {
    return {
        id: "menu-1",
        code: "vehicles",
        label: "Armada",
        path: "/dashboard/vehicles",
        icon: "FiTruck",
        parentId: null,
        parentLabel: null,
        sortOrder: 1,
        childCount: 0,
        permissionIds: [],
        permissionCodes: [],
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
        ...overrides,
    };
}

function mockRepo(overrides: Partial<MenuRepository> = {}): MenuRepository {
    return {
        findAll: vi.fn(),
        findById: vi.fn().mockResolvedValue(null),
        findByCode: vi.fn().mockResolvedValue(null),
        create: vi.fn(),
        update: vi.fn(),
        delete: vi.fn(),
        ...overrides,
    } as unknown as MenuRepository;
}

describe("MenuService", () => {
    it("menolak menu menjadi induk dirinya sendiri saat update", async () => {
        const repo = mockRepo({
            findById: vi.fn().mockResolvedValue(createMenu({ id: "menu-1" })),
        });
        const service = new MenuService(repo);

        await expect(service.update("menu-1", { parentId: "menu-1" })).rejects.toThrow(
            "induk dirinya sendiri"
        );
        expect(repo.update).not.toHaveBeenCalled();
    });

    it("menolak penghapusan menu yang masih memiliki sub-menu", async () => {
        const repo = mockRepo({
            findById: vi.fn().mockResolvedValue(createMenu({ childCount: 2 })),
        });
        const service = new MenuService(repo);

        await expect(service.delete("menu-1")).rejects.toThrow("sub-menu");
        expect(repo.delete).not.toHaveBeenCalled();
    });
});
