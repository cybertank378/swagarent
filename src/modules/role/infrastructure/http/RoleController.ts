// Files: src/modules/role/infrastructure/http/RoleController.ts

import { type NextRequest, NextResponse } from "next/server";

import { handleZodError } from "@/core/errors/handleZodError";
import type { RoleService } from "@/modules/role/application/services/RoleService";
import {
    CreatePermissionSchema,
    CreateRoleSchema,
    UpdatePermissionSchema,
    UpdateRoleSchema,
} from "@/modules/role/infrastructure/validators/RoleValidator";
import { logSecurityEvent } from "@/security/auditLogger";
import { requireAdmin } from "@/security/policyEngine";

export class RoleController {
    constructor(private readonly service: RoleService) {}

    async findAllRoles(request: NextRequest): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const data = await this.service.findAllRoles();
            return NextResponse.json(data);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Gagal memuat data role";
            return NextResponse.json({ error: "SERVER_ERROR", message }, { status: 500 });
        }
    }

    async createRole(request: NextRequest): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const parsed = CreateRoleSchema.parse(await request.json());
            const created = await this.service.createRole(parsed);

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "ROLE_CREATE",
                module: "role",
                entityId: created.id,
                newData: { code: created.code, name: created.name },
                ipAddress: request.headers.get("x-forwarded-for"),
                userAgent: request.headers.get("user-agent"),
            });

            return NextResponse.json(created, { status: 201 });
        } catch (error: unknown) {
            if (error instanceof Error && error.message.includes("sudah digunakan")) {
                return NextResponse.json(
                    { error: "CONFLICT", message: error.message },
                    { status: 409 }
                );
            }
            return handleZodError(error);
        }
    }

    async updateRole(
        request: NextRequest,
        paramsPromise: Promise<{ id: string }>
    ): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const { id } = await paramsPromise;
            const parsed = UpdateRoleSchema.parse(await request.json());
            const updated = await this.service.updateRole(id, parsed);

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "ROLE_UPDATE",
                module: "role",
                entityId: id,
                newData: {
                    name: updated.name,
                    permissionCount: updated.permissionIds.length,
                },
                ipAddress: request.headers.get("x-forwarded-for"),
                userAgent: request.headers.get("user-agent"),
            });

            return NextResponse.json(updated);
        } catch (error: unknown) {
            if (error instanceof Error && error.message === "Role tidak ditemukan") {
                return NextResponse.json(
                    { error: "NOT_FOUND", message: error.message },
                    { status: 404 }
                );
            }
            return handleZodError(error);
        }
    }

    async deleteRole(
        request: NextRequest,
        paramsPromise: Promise<{ id: string }>
    ): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const { id } = await paramsPromise;
            await this.service.deleteRole(id);

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "ROLE_DELETE",
                module: "role",
                entityId: id,
                ipAddress: request.headers.get("x-forwarded-for"),
                userAgent: request.headers.get("user-agent"),
            });

            return NextResponse.json({ success: true, message: "Role berhasil dihapus" });
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Gagal menghapus role";
            const status = message === "Role tidak ditemukan" ? 404 : 400;
            return NextResponse.json({ error: "BAD_REQUEST", message }, { status });
        }
    }

    async findAllPermissions(request: NextRequest): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const data = await this.service.findAllPermissions();
            return NextResponse.json(data);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Gagal memuat data permission";
            return NextResponse.json({ error: "SERVER_ERROR", message }, { status: 500 });
        }
    }

    async createPermission(request: NextRequest): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const parsed = CreatePermissionSchema.parse(await request.json());
            const created = await this.service.createPermission(parsed);

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "PERMISSION_CREATE",
                module: "permission",
                entityId: created.id,
                newData: { code: created.code, name: created.name },
                ipAddress: request.headers.get("x-forwarded-for"),
                userAgent: request.headers.get("user-agent"),
            });

            return NextResponse.json(created, { status: 201 });
        } catch (error: unknown) {
            if (error instanceof Error && error.message.includes("sudah digunakan")) {
                return NextResponse.json(
                    { error: "CONFLICT", message: error.message },
                    { status: 409 }
                );
            }
            return handleZodError(error);
        }
    }

    async updatePermission(
        request: NextRequest,
        paramsPromise: Promise<{ id: string }>
    ): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const { id } = await paramsPromise;
            const parsed = UpdatePermissionSchema.parse(await request.json());
            const updated = await this.service.updatePermission(id, parsed);

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "PERMISSION_UPDATE",
                module: "permission",
                entityId: id,
                newData: { name: updated.name },
                ipAddress: request.headers.get("x-forwarded-for"),
                userAgent: request.headers.get("user-agent"),
            });

            return NextResponse.json(updated);
        } catch (error: unknown) {
            if (error instanceof Error && error.message === "Permission tidak ditemukan") {
                return NextResponse.json(
                    { error: "NOT_FOUND", message: error.message },
                    { status: 404 }
                );
            }
            return handleZodError(error);
        }
    }

    async deletePermission(
        request: NextRequest,
        paramsPromise: Promise<{ id: string }>
    ): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const { id } = await paramsPromise;
            await this.service.deletePermission(id);

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "PERMISSION_DELETE",
                module: "permission",
                entityId: id,
                ipAddress: request.headers.get("x-forwarded-for"),
                userAgent: request.headers.get("user-agent"),
            });

            return NextResponse.json({ success: true, message: "Permission berhasil dihapus" });
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Gagal menghapus permission";
            const status = message === "Permission tidak ditemukan" ? 404 : 400;
            return NextResponse.json({ error: "BAD_REQUEST", message }, { status });
        }
    }
}
