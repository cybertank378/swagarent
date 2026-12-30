// Files: src/app/api/heroes/route.ts

import type { NextRequest } from "next/server";

import { buildHeroController } from "./_factory";

const controller = buildHeroController();

export async function GET() {
    return controller.findAll();
}

export async function POST(request: NextRequest) {
    return controller.create(request);
}
