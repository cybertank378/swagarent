// Files: src/app/api/heroes/_factory.ts

import { HeroService } from "@/modules/hero/application/services/HeroService";
import { HeroController } from "@/modules/hero/infrastructure/http/HeroController";
import { HeroRepository } from "@/modules/hero/infrastructure/repo/HeroRepository";

export function buildHeroController(): HeroController {
    const repo = new HeroRepository();
    const service = new HeroService(repo);
    return new HeroController(service);
}
