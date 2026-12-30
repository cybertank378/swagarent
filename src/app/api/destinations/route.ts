// Files: src/app/api/destinations/route.ts

import type { NextRequest } from "next/server";

import { buildDestinationController } from "./_factory";

const controller = buildDestinationController();

export async function GET(request: NextRequest) {
    return controller.findAll(request);
}

export async function POST(request: NextRequest) {
    return controller.create(request);
}
