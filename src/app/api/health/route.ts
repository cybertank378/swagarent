// Files: src/app/api/health/route.ts

import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
    return NextResponse.json(
        {
            status: "ok",
            service: "swagarent",
            timestamp: new Date().toISOString(),
        },
        { status: 200 }
    );
}
