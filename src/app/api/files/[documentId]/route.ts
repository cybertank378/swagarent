// Files: src/app/api/files/[documentId]/route.ts

import type { NextRequest } from "next/server";

import { buildFilesController } from "../_factory";

const controller = buildFilesController();

interface RouteContext {
    params: Promise<{ documentId: string }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
    return controller.getDocument(request, params);
}
