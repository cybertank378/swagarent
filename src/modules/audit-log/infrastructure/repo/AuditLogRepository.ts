// Files: src/modules/audit-log/infrastructure/repo/AuditLogRepository.ts

import type { Prisma } from "@/generated/prisma";
import { prisma } from "@/libs/prisma";
import type {
    AuditLogFilterDTO,
    AuditLogListResponseDTO,
} from "@/modules/audit-log/domain/dto/AuditLogDTO";

export class AuditLogRepository {
    async findPaginated(filter: AuditLogFilterDTO): Promise<AuditLogListResponseDTO> {
        const page = Math.max(1, filter.page ?? 1);
        const limit = Math.min(100, Math.max(1, filter.limit ?? 20));
        const skip = (page - 1) * limit;

        const where: Prisma.AuditLogWhereInput = {};
        if (filter.module && filter.module.trim() !== "") {
            where.module = filter.module.trim();
        }
        if (filter.action && filter.action.trim() !== "") {
            where.action = { contains: filter.action.trim(), mode: "insensitive" };
        }
        if (filter.search && filter.search.trim() !== "") {
            const q = filter.search.trim();
            where.OR = [
                { action: { contains: q, mode: "insensitive" } },
                { module: { contains: q, mode: "insensitive" } },
                { entityId: { contains: q, mode: "insensitive" } },
                { user: { name: { contains: q, mode: "insensitive" } } },
                { user: { email: { contains: q, mode: "insensitive" } } },
            ];
        }

        const [rows, total, moduleRows] = await Promise.all([
            prisma.auditLog.findMany({
                where,
                include: {
                    user: { select: { name: true, email: true } },
                },
                orderBy: { createdAt: "desc" },
                skip,
                take: limit,
            }),
            prisma.auditLog.count({ where }),
            prisma.auditLog.findMany({
                distinct: ["module"],
                select: { module: true },
                orderBy: { module: "asc" },
            }),
        ]);

        return {
            data: rows.map((row) => ({
                id: row.id,
                userId: row.userId,
                userName: row.user?.name ?? null,
                userEmail: row.user?.email ?? null,
                action: row.action,
                module: row.module,
                entityId: row.entityId,
                oldData: row.oldData,
                newData: row.newData,
                ipAddress: row.ipAddress,
                userAgent: row.userAgent,
                createdAt: row.createdAt.toISOString(),
            })),
            meta: {
                page,
                limit,
                total,
                totalPages: Math.max(1, Math.ceil(total / limit)),
            },
            modules: moduleRows.map((m) => m.module),
        };
    }
}
