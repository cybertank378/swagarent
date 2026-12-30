// Files: src/modules/hero/infrastructure/http/HeroController.ts

import { type NextRequest, NextResponse } from "next/server";

import { handleZodError } from "@/core/errors/handleZodError";
import type { HeroService } from "@/modules/hero/application/services/HeroService";
import {
    CreateHeroSchema,
    UpdateHeroSchema,
} from "@/modules/hero/infrastructure/validators/HeroValidator";
import { logSecurityEvent } from "@/security/auditLogger";
import { requireAdmin } from "@/security/policyEngine";

export class HeroController {
    constructor(private readonly service: HeroService) {}

    async findAll(): Promise<Response> {
        try {
            const data = await this.service.findAll();
            return NextResponse.json(data);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Gagal memuat data hero";
            return NextResponse.json({ error: "SERVER_ERROR", message }, { status: 500 });
        }
    }

    async findById(paramsPromise: Promise<{ id: string }>): Promise<Response> {
        try {
            const { id } = await paramsPromise;
            const item = await this.service.findById(id);
            if (!item) {
                return NextResponse.json(
                    { error: "NOT_FOUND", message: "Slide hero tidak ditemukan" },
                    { status: 404 }
                );
            }
            return NextResponse.json(item);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Gagal memuat slide hero";
            return NextResponse.json({ error: "SERVER_ERROR", message }, { status: 500 });
        }
    }

    async create(request: NextRequest): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const parsed = CreateHeroSchema.parse(await request.json());
            const created = await this.service.create(parsed);

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "HERO_CREATE",
                module: "hero",
                entityId: created.id,
                newData: { title: created.title, ctaUrl: created.ctaUrl },
                ipAddress: request.headers.get("x-forwarded-for"),
                userAgent: request.headers.get("user-agent"),
            });

            return NextResponse.json(created, { status: 201 });
        } catch (error: unknown) {
            return handleZodError(error);
        }
    }

    async update(request: NextRequest, paramsPromise: Promise<{ id: string }>): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const { id } = await paramsPromise;
            const existing = await this.service.findById(id);
            if (!existing) {
                return NextResponse.json(
                    { error: "NOT_FOUND", message: "Slide hero tidak ditemukan" },
                    { status: 404 }
                );
            }

            const parsed = UpdateHeroSchema.parse(await request.json());
            const updated = await this.service.update(id, parsed);

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "HERO_UPDATE",
                module: "hero",
                entityId: id,
                oldData: { title: existing.title },
                newData: { title: updated.title },
                ipAddress: request.headers.get("x-forwarded-for"),
                userAgent: request.headers.get("user-agent"),
            });

            return NextResponse.json(updated);
        } catch (error: unknown) {
            return handleZodError(error);
        }
    }

    async delete(request: NextRequest, paramsPromise: Promise<{ id: string }>): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const { id } = await paramsPromise;
            const existing = await this.service.findById(id);
            if (!existing) {
                return NextResponse.json(
                    { error: "NOT_FOUND", message: "Slide hero tidak ditemukan" },
                    { status: 404 }
                );
            }

            await this.service.delete(id);

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "HERO_DELETE",
                module: "hero",
                entityId: id,
                oldData: { title: existing.title },
                ipAddress: request.headers.get("x-forwarded-for"),
                userAgent: request.headers.get("user-agent"),
            });

            return NextResponse.json({ success: true, message: "Slide hero berhasil dihapus" });
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Gagal menghapus slide hero";
            return NextResponse.json({ error: "SERVER_ERROR", message }, { status: 500 });
        }
    }
}
