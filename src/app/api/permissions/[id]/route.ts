// Files: src/app/api/permissions/[id]/route.ts

import type { NextRequest } from "next/server";

import { buildRoleController } from "../_factory";

const controller = buildRoleController();

interface RouteContext {
    params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
    return controller.updatePermission(request, params);
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
    return controller.deletePermission(request, params);
}
