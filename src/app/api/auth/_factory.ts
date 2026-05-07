//Files: src/app/api/auth/_factory.ts.ts

import { AuthController }
    from "@/modules/auth/infrastructure/http/AuthController";

import { AuthService }
    from "@/modules/auth/application/services/AuthServices";

import { HashService }
    from "@/modules/auth/application/services/HashService";

import { JwtService }
    from "@/modules/auth/application/services/JwtService";

import { CookieService }
    from "@/modules/auth/application/services/CookieService";

import { MailService }
    from "@/modules/auth/application/services/MailService";
import {AuthRepository} from "@/modules/auth/infrastructure/repo/AuthRepository";

/**
 * =========================================================
 * AUTH FACTORY
 * =========================================================
 */

export function buildAuthController():
    AuthController {
    /**
     * =====================================================
     * INFRASTRUCTURE
     * =====================================================
     */

    const repository =
        new AuthRepository();

    const hashService =
        new HashService();

    const jwtService =
        new JwtService();

    const cookieService =
        new CookieService();

    const mailService =
        new MailService();

    /**
     * =====================================================
     * APPLICATION
     * =====================================================
     */

    const authService =
        new AuthService(
            repository,
            hashService,
            jwtService,
            cookieService,
            mailService,
        );

    /**
     * =====================================================
     * CONTROLLER
     * =====================================================
     */

    return new AuthController(
        authService,
    );
}