// Files: src/modules/audit-log/domain/dto/AuditLogDTO.ts

export interface AuditLogResponseDTO {
    id: string;
    userId: string | null;
    userName: string | null;
    userEmail: string | null;
    action: string;
    module: string;
    entityId: string | null;
    oldData: unknown;
    newData: unknown;
    ipAddress: string | null;
    userAgent: string | null;
    createdAt: string;
}

export interface AuditLogListResponseDTO {
    data: AuditLogResponseDTO[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
    modules: string[];
}

export interface AuditLogFilterDTO {
    page?: number;
    limit?: number;
    search?: string;
    module?: string;
    action?: string;
}
