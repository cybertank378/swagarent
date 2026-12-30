// Files: src/modules/audit-log/infrastructure/http/AuditLogController.ts

import { type NextRequest, NextResponse } from "next/server";

import type { AuditLogService } from "@/modules/audit-log/application/services/AuditLogService";
import { requireAdmin } from "@/security/policyEngine";

export class AuditLogController {
    constructor(private readonly service: AuditLogService) {}

    async findAll(request: NextRequest): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const { searchParams } = request.nextUrl;
            const pageParam = Number(searchParams.get("page") ?? "1");
            const limitParam = Number(searchParams.get("limit") ?? "20");

            const data = await this.service.findPaginated({
                page: Number.isFinite(pageParam) ? pageParam : 1,
                limit: Number.isFinite(limitParam) ? limitParam : 20,
                search: searchParams.get("search") ?? undefined,
                module: searchParams.get("module") ?? undefined,
                action: searchParams.get("action") ?? undefined,
            });

            return NextResponse.json(data);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Gagal memuat log audit";
            return NextResponse.json({ error: "SERVER_ERROR", message }, { status: 500 });
        }
    }
}
