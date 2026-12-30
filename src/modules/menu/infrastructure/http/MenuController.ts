// Files: src/modules/menu/infrastructure/http/MenuController.ts

import { type NextRequest, NextResponse } from "next/server";

import { handleZodError } from "@/core/errors/handleZodError";
import type { MenuService } from "@/modules/menu/application/services/MenuService";
import {
    CreateMenuSchema,
    UpdateMenuSchema,
} from "@/modules/menu/infrastructure/validators/MenuValidator";
import { logSecurityEvent } from "@/security/auditLogger";
import { requireAdmin } from "@/security/policyEngine";

export class MenuController {
    constructor(private readonly service: MenuService) {}

    async findAll(request: NextRequest): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const data = await this.service.findAll();
            return NextResponse.json(data);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Gagal memuat data menu";
            return NextResponse.json({ error: "SERVER_ERROR", message }, { status: 500 });
        }
    }

    async create(request: NextRequest): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const parsed = CreateMenuSchema.parse(await request.json());
            const created = await this.service.create(parsed);

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "MENU_CREATE",
                module: "menu",
                entityId: created.id,
                newData: { code: created.code, label: created.label, path: created.path },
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

    async update(request: NextRequest, paramsPromise: Promise<{ id: string }>): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const { id } = await paramsPromise;
            const parsed = UpdateMenuSchema.parse(await request.json());
            const updated = await this.service.update(id, parsed);

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "MENU_UPDATE",
                module: "menu",
                entityId: id,
                newData: { label: updated.label, path: updated.path, sortOrder: updated.sortOrder },
                ipAddress: request.headers.get("x-forwarded-for"),
                userAgent: request.headers.get("user-agent"),
            });

            return NextResponse.json(updated);
        } catch (error: unknown) {
            if (error instanceof Error && error.message === "Menu tidak ditemukan") {
                return NextResponse.json(
                    { error: "NOT_FOUND", message: error.message },
                    { status: 404 }
                );
            }
            if (error instanceof Error && error.message.includes("induk dirinya")) {
                return NextResponse.json(
                    { error: "BAD_REQUEST", message: error.message },
                    { status: 400 }
                );
            }
            return handleZodError(error);
        }
    }

    async delete(request: NextRequest, paramsPromise: Promise<{ id: string }>): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const { id } = await paramsPromise;
            await this.service.delete(id);

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "MENU_DELETE",
                module: "menu",
                entityId: id,
                ipAddress: request.headers.get("x-forwarded-for"),
                userAgent: request.headers.get("user-agent"),
            });

            return NextResponse.json({ success: true, message: "Menu berhasil dihapus" });
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Gagal menghapus menu";
            const status = message === "Menu tidak ditemukan" ? 404 : 400;
            return NextResponse.json({ error: "BAD_REQUEST", message }, { status });
        }
    }
}
