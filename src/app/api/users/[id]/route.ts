// Files: src/app/api/users/[id]/route.ts

import type { NextRequest } from "next/server";

import { buildUsersController } from "../_factory";

const controller = buildUsersController();

interface RouteContext {
    params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
    return controller.findById(request, params);
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
    return controller.update(request, params);
}
