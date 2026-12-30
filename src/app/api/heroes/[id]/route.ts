// Files: src/app/api/heroes/[id]/route.ts

import type { NextRequest } from "next/server";

import { buildHeroController } from "../_factory";

const controller = buildHeroController();

interface RouteContext {
    params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
    return controller.findById(params);
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
    return controller.update(request, params);
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
    return controller.delete(request, params);
}
