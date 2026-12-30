// Files: src/app/api/menus/[id]/route.ts

import type { NextRequest } from "next/server";

import { buildMenuController } from "../_factory";

const controller = buildMenuController();

interface RouteContext {
    params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
    return controller.update(request, params);
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
    return controller.delete(request, params);
}
