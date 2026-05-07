//Files: src/app/api/auth/login/route.ts.ts
import {NextRequest} from "next/server";

import {buildAuthController} from "../_factory";

const controller =
    buildAuthController();

export async function POST(
    request: NextRequest,
) {
    return controller.login(
        request,
    );
}