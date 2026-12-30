// Files: src/app/api/audit-logs/route.ts

import type { NextRequest } from "next/server";

import { buildAuditLogController } from "./_factory";

const controller = buildAuditLogController();

export async function GET(request: NextRequest) {
    return controller.findAll(request);
}
