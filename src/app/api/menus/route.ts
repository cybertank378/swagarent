// Files: src/app/api/menus/route.ts

import type { NextRequest } from "next/server";

import { buildMenuController } from "./_factory";

const controller = buildMenuController();

export async function GET(request: NextRequest) {
    return controller.findAll(request);
}

export async function POST(request: NextRequest) {
    return controller.create(request);
}
