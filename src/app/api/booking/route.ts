// Files: src/app/api/booking/route.ts

import type { NextRequest } from "next/server";

import { buildBookingController } from "./_factory";

const controller = buildBookingController();

export async function GET(request: NextRequest) {
    return controller.findAll(request);
}

export async function POST(request: NextRequest) {
    return controller.create(request);
}
