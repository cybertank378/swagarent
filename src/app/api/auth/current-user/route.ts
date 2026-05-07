//Files: src/app/api/auth/current-user/route.ts
import { NextRequest }
    from "next/server";

import { buildAuthController }
    from "../_factory";

const controller =
    buildAuthController();

export async function GET(
    request: NextRequest,
) {
    return controller.currentUser(
        request,
    );
}
