// Files: src/app/api/settings/route.ts

import type { NextRequest } from "next/server";

import { buildSiteSettingController } from "./_factory";

const controller = buildSiteSettingController();

export async function GET() {
    return controller.get();
}

export async function PUT(request: NextRequest) {
    return controller.update(request);
}
