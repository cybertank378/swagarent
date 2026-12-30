// Files: src/app/api/audit-logs/_factory.ts

import { AuditLogService } from "@/modules/audit-log/application/services/AuditLogService";
import { AuditLogController } from "@/modules/audit-log/infrastructure/http/AuditLogController";
import { AuditLogRepository } from "@/modules/audit-log/infrastructure/repo/AuditLogRepository";

export function buildAuditLogController(): AuditLogController {
    const repo = new AuditLogRepository();
    const service = new AuditLogService(repo);
    return new AuditLogController(service);
}
