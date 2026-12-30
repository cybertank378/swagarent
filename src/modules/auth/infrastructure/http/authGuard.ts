// Files: src/modules/auth/infrastructure/http/authGuard.ts
// Re-export ke single source of truth di src/security/

export { ACCESS_TOKEN_COOKIE, type AuthUser, getAuthContext } from "@/security/AuthContext";
export {
    canAccess,
    type PolicyFailure,
    type PolicyResult,
    type PolicySuccess,
    requireAdmin,
    requireAuth,
    requirePermission,
    requireRole,
} from "@/security/policyEngine";
