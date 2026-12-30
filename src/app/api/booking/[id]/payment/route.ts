// Files: src/app/api/booking/[id]/payment/route.ts

import type { NextRequest } from "next/server";

import { buildBookingController } from "../../_factory";

const controller = buildBookingController();

interface RouteContext {
    params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, { params }: RouteContext) {
    return controller.uploadPayment(request, params);
}
