// Files: src/app/api/destinations/[id]/route.ts

import type { NextRequest } from "next/server";

import { buildDestinationController } from "../_factory";

const controller = buildDestinationController();

interface RouteContext {
    params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
    return controller.findById(params);
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
    return controller.update(request, params);
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
    return controller.delete(request, params);
}
