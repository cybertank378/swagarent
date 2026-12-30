// Files: src/modules/hero/infrastructure/repo/HeroRepository.ts

import { prisma } from "@/libs/prisma";
import type {
    CreateHeroRequestDTO,
    HeroResponseDTO,
    UpdateHeroRequestDTO,
} from "@/modules/hero/domain/dto/HeroDTO";

function mapHeroRow(row: {
    id: string;
    title: string | null;
    subtitle: string | null;
    imageFront: string | null;
    imageBack: string | null;
    ctaLabel: string | null;
    ctaUrl: string | null;
    createdAt: Date;
    updatedAt: Date;
}): HeroResponseDTO {
    return {
        id: row.id,
        title: row.title ?? "",
        subtitle: row.subtitle ?? "",
        imageFront: row.imageFront ?? "/assets/images/background/bg-car-hero2.webp",
        imageBack: row.imageBack ?? "Swaga Rent",
        ctaLabel: row.ctaLabel ?? "Lihat Armada",
        ctaUrl: row.ctaUrl ?? "/vehicle",
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
    };
}

export class HeroRepository {
    async findAll(): Promise<HeroResponseDTO[]> {
        const rows = await prisma.hero.findMany({
            orderBy: { createdAt: "asc" },
        });
        return rows.map(mapHeroRow);
    }

    async findById(id: string): Promise<HeroResponseDTO | null> {
        const row = await prisma.hero.findUnique({ where: { id } });
        return row ? mapHeroRow(row) : null;
    }

    async create(dto: CreateHeroRequestDTO): Promise<HeroResponseDTO> {
        const row = await prisma.hero.create({
            data: {
                title: dto.title,
                subtitle: dto.subtitle,
                imageFront: dto.imageFront,
                imageBack: dto.imageBack ?? "Swaga Rent",
                ctaLabel: dto.ctaLabel,
                ctaUrl: dto.ctaUrl,
            },
        });
        return mapHeroRow(row);
    }

    async update(id: string, dto: UpdateHeroRequestDTO): Promise<HeroResponseDTO> {
        const row = await prisma.hero.update({
            where: { id },
            data: {
                ...(dto.title !== undefined ? { title: dto.title } : {}),
                ...(dto.subtitle !== undefined ? { subtitle: dto.subtitle } : {}),
                ...(dto.imageFront !== undefined ? { imageFront: dto.imageFront } : {}),
                ...(dto.imageBack !== undefined ? { imageBack: dto.imageBack } : {}),
                ...(dto.ctaLabel !== undefined ? { ctaLabel: dto.ctaLabel } : {}),
                ...(dto.ctaUrl !== undefined ? { ctaUrl: dto.ctaUrl } : {}),
            },
        });
        return mapHeroRow(row);
    }

    async delete(id: string): Promise<void> {
        await prisma.hero.delete({ where: { id } });
    }
}
