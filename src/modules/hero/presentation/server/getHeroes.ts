// Files: src/modules/hero/presentation/server/getHeroes.ts

import { DEFAULT_HERO_SLIDES, type HeroResponseDTO } from "@/modules/hero/domain/dto/HeroDTO";
import { HeroRepository } from "@/modules/hero/infrastructure/repo/HeroRepository";

export async function getHeroes(): Promise<ReadonlyArray<HeroResponseDTO>> {
    try {
        const repo = new HeroRepository();
        const rows = await repo.findAll();
        return rows.length > 0 ? rows : DEFAULT_HERO_SLIDES;
    } catch {
        return DEFAULT_HERO_SLIDES;
    }
}
