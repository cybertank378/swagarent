//Files: src/modules/destination/infrastructure/repo/DestinationRepository.ts

import { prisma } from "@/libs/prisma";
import type {
    CreateDestinationRequestDTO,
    DestinationResponseDTO,
    UpdateDestinationRequestDTO,
} from "@/modules/destination/domain/dto/DestinationDTO";
import type { DestinationRepositoryInterface } from "@/modules/destination/domain/interfaces/DestinationRepositoryInterface";

export class DestinationRepository implements DestinationRepositoryInterface {
    async findAll(onlyActive = false): Promise<DestinationResponseDTO[]> {
        const rows = await prisma.tourDestination.findMany({
            where: onlyActive ? { isActive: true } : {},
            orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        });

        return rows.map((row) => ({
            id: row.id,
            title: row.title,
            image: row.image,
            highlights: row.highlights,
            sortOrder: row.sortOrder,
            isActive: row.isActive,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
        }));
    }

    async findById(id: string): Promise<DestinationResponseDTO | null> {
        const row = await prisma.tourDestination.findFirst({
            where: { id },
        });

        if (!row) return null;

        return {
            id: row.id,
            title: row.title,
            image: row.image,
            highlights: row.highlights,
            sortOrder: row.sortOrder,
            isActive: row.isActive,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
        };
    }

    async create(payload: CreateDestinationRequestDTO): Promise<DestinationResponseDTO> {
        const row = await prisma.tourDestination.create({
            data: {
                title: payload.title,
                image: payload.image,
                highlights: payload.highlights,
                sortOrder: payload.sortOrder ?? 0,
                isActive: payload.isActive ?? true,
            },
        });

        return {
            id: row.id,
            title: row.title,
            image: row.image,
            highlights: row.highlights,
            sortOrder: row.sortOrder,
            isActive: row.isActive,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
        };
    }

    async update(payload: UpdateDestinationRequestDTO): Promise<DestinationResponseDTO> {
        const row = await prisma.tourDestination.update({
            where: { id: payload.id },
            data: {
                title: payload.title,
                image: payload.image,
                highlights: payload.highlights,
                sortOrder: payload.sortOrder ?? 0,
                isActive: payload.isActive ?? true,
            },
        });

        return {
            id: row.id,
            title: row.title,
            image: row.image,
            highlights: row.highlights,
            sortOrder: row.sortOrder,
            isActive: row.isActive,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
        };
    }

    async delete(id: string): Promise<void> {
        await prisma.tourDestination.delete({
            where: { id },
        });
    }
}
