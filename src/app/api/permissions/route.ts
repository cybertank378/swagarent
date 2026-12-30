// Files: src/app/api/permissions/route.ts

import type { NextRequest } from "next/server";

import { buildRoleController } from "./_factory";

const controller = buildRoleController();

export async function GET(request: NextRequest) {
    return controller.findAllPermissions(request);
}

export async function POST(request: NextRequest) {
    return controller.createPermission(request);
}
