// Files: src/app/api/booking/[id]/route.ts

import type { NextRequest } from "next/server";

import { buildBookingController } from "../_factory";

const controller = buildBookingController();

interface RouteContext {
    params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
    return controller.findById(request, params);
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
    return controller.updateStatus(request, params);
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
    return controller.delete(request, params);
}
