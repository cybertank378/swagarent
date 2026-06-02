//Files: src/app/api/auth/logout/route.ts
import type { NextRequest } from "next/server";

import { buildAuthController } from "../_factory";

const controller = buildAuthController();

export async function POST(request: NextRequest) {
    return controller.logout(request);
}
