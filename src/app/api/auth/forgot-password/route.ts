//Files: src/app/api/auth/forgot-password/route.ts

import type { NextRequest } from "next/server";

import { buildAuthController } from "../_factory";

const controller = buildAuthController();

export async function POST(request: NextRequest) {
    return controller.forgotPassword(request);
}
