// Files: src/modules/audit-log/application/services/AuditLogService.ts

import type {
    AuditLogFilterDTO,
    AuditLogListResponseDTO,
} from "@/modules/audit-log/domain/dto/AuditLogDTO";
import type { AuditLogRepository } from "@/modules/audit-log/infrastructure/repo/AuditLogRepository";

export class AuditLogService {
    constructor(private readonly repo: AuditLogRepository) {}

    async findPaginated(filter: AuditLogFilterDTO): Promise<AuditLogListResponseDTO> {
        return this.repo.findPaginated(filter);
    }
}
