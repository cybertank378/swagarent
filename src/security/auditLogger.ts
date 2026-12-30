// Files: src/security/auditLogger.ts

import { prisma } from "@/libs/prisma";

export interface AuditLogEntry {
    userId?: string | null;
    action: string;
    module: string;
    entityId?: string | null;
    oldData?: Record<string, unknown> | null;
    newData?: Record<string, unknown> | null;
    ipAddress?: string | null;
    userAgent?: string | null;
}

export async function logSecurityEvent(entry: AuditLogEntry): Promise<void> {
    try {
        await prisma.auditLog.create({
            data: {
                userId: entry.userId ?? null,
                action: entry.action,
                module: entry.module,
                entityId: entry.entityId ?? null,
                oldData: entry.oldData ? JSON.parse(JSON.stringify(entry.oldData)) : undefined,
                newData: entry.newData ? JSON.parse(JSON.stringify(entry.newData)) : undefined,
                ipAddress: entry.ipAddress ?? null,
                userAgent: entry.userAgent ?? null,
            },
        });
    } catch (error: unknown) {
        console.warn("[AUDIT_LOG_FAILED]", error instanceof Error ? error.message : error);
    }
}
