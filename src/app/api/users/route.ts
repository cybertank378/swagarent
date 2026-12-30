// Files: src/app/api/users/route.ts

import type { NextRequest } from "next/server";

import { buildUsersController } from "./_factory";

const controller = buildUsersController();

export async function GET(request: NextRequest) {
    return controller.list(request);
}
