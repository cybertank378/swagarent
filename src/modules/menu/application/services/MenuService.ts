// Files: src/modules/menu/application/services/MenuService.ts

import type {
    CreateMenuRequestDTO,
    MenuResponseDTO,
    UpdateMenuRequestDTO,
} from "@/modules/menu/domain/dto/MenuDTO";
import type { MenuRepository } from "@/modules/menu/infrastructure/repo/MenuRepository";

export class MenuService {
    constructor(private readonly repo: MenuRepository) {}

    async findAll(): Promise<MenuResponseDTO[]> {
        return this.repo.findAll();
    }

    async findById(id: string): Promise<MenuResponseDTO | null> {
        return this.repo.findById(id);
    }

    async create(payload: CreateMenuRequestDTO): Promise<MenuResponseDTO> {
        const existing = await this.repo.findByCode(payload.code);
        if (existing) {
            throw new Error(`Kode menu "${payload.code}" sudah digunakan`);
        }
        return this.repo.create(payload);
    }

    async update(id: string, payload: UpdateMenuRequestDTO): Promise<MenuResponseDTO> {
        const existing = await this.repo.findById(id);
        if (!existing) {
            throw new Error("Menu tidak ditemukan");
        }
        if (payload.parentId === id) {
            throw new Error("Menu tidak boleh menjadi induk dirinya sendiri");
        }
        return this.repo.update(id, payload);
    }

    async delete(id: string): Promise<void> {
        const existing = await this.repo.findById(id);
        if (!existing) {
            throw new Error("Menu tidak ditemukan");
        }
        if (existing.childCount > 0) {
            throw new Error(
                `Menu "${existing.label}" masih memiliki ${existing.childCount} sub-menu`
            );
        }
        await this.repo.delete(id);
    }
}
