// Files: src/modules/hero/application/services/HeroService.ts

import { sanitizePlainText, sanitizeSafeUrl } from "@/core/utils/sanitizeHtml";
import type {
    CreateHeroRequestDTO,
    HeroResponseDTO,
    UpdateHeroRequestDTO,
} from "@/modules/hero/domain/dto/HeroDTO";
import type { HeroRepository } from "@/modules/hero/infrastructure/repo/HeroRepository";

export class HeroService {
    constructor(private readonly repo: HeroRepository) {}

    findAll(): Promise<HeroResponseDTO[]> {
        return this.repo.findAll();
    }

    findById(id: string): Promise<HeroResponseDTO | null> {
        return this.repo.findById(id);
    }

    create(dto: CreateHeroRequestDTO): Promise<HeroResponseDTO> {
        return this.repo.create({
            title: sanitizePlainText(dto.title),
            subtitle: sanitizePlainText(dto.subtitle),
            imageFront: sanitizeSafeUrl(dto.imageFront),
            imageBack: dto.imageBack ? sanitizePlainText(dto.imageBack) : "Swaga Rent",
            ctaLabel: sanitizePlainText(dto.ctaLabel),
            ctaUrl: sanitizeSafeUrl(dto.ctaUrl) || "/vehicle",
        });
    }

    update(id: string, dto: UpdateHeroRequestDTO): Promise<HeroResponseDTO> {
        return this.repo.update(id, {
            ...(dto.title !== undefined ? { title: sanitizePlainText(dto.title) } : {}),
            ...(dto.subtitle !== undefined ? { subtitle: sanitizePlainText(dto.subtitle) } : {}),
            ...(dto.imageFront !== undefined
                ? { imageFront: sanitizeSafeUrl(dto.imageFront) }
                : {}),
            ...(dto.imageBack !== undefined ? { imageBack: sanitizePlainText(dto.imageBack) } : {}),
            ...(dto.ctaLabel !== undefined ? { ctaLabel: sanitizePlainText(dto.ctaLabel) } : {}),
            ...(dto.ctaUrl !== undefined
                ? { ctaUrl: sanitizeSafeUrl(dto.ctaUrl) || "/vehicle" }
                : {}),
        });
    }

    delete(id: string): Promise<void> {
        return this.repo.delete(id);
    }
}
