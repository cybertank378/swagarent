// Files: src/modules/users/infrastructure/http/UsersController.ts

import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { handleZodError } from "@/core/errors/handleZodError";
import type { UsersRepository } from "@/modules/users/infrastructure/repo/UsersRepository";
import { logSecurityEvent } from "@/security/auditLogger";
import { requireAdmin } from "@/security/policyEngine";

const QuerySchema = z.object({
    role: z.enum(["ADMIN", "CUSTOMER"]).optional(),
    search: z.string().max(120).optional(),
});

const UpdateUserSchema = z.object({
    isActive: z.boolean().optional(),
    role: z.enum(["ADMIN", "CUSTOMER"]).optional(),
});

export class UsersController {
    constructor(private readonly repo: UsersRepository) {}

    async list(request: NextRequest): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const query = QuerySchema.parse({
                role: request.nextUrl.searchParams.get("role") ?? undefined,
                search: request.nextUrl.searchParams.get("search") ?? undefined,
            });

            const users = await this.repo.list(query);
            return NextResponse.json(users);
        } catch (error) {
            return handleZodError(error);
        }
    }

    async findById(request: NextRequest, params: Promise<{ id: string }>): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        const { id } = await params;
        const detail = await this.repo.findById(id);

        if (!detail) {
            return NextResponse.json(
                { error: "NOT_FOUND", message: "Pengguna tidak ditemukan" },
                { status: 404 }
            );
        }

        return NextResponse.json(detail);
    }

    async update(request: NextRequest, params: Promise<{ id: string }>): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const { id } = await params;
            const body = UpdateUserSchema.parse(await request.json());

            const result = await this.repo.update(id, body);
            if (!result) {
                return NextResponse.json(
                    { error: "NOT_FOUND", message: "Pengguna tidak ditemukan" },
                    { status: 404 }
                );
            }

            await logSecurityEvent({
                userId: auth.user.sub,
                action: "UPDATE_USER",
                module: "users",
                entityId: id,
                oldData: {
                    role: result.previousRole,
                    isActive: result.previousActive,
                },
                newData: {
                    role: result.updated.role,
                    isActive: result.updated.isActive,
                },
                userAgent: request.headers.get("user-agent"),
            });

            return NextResponse.json(result.updated);
        } catch (error) {
            return handleZodError(error);
        }
    }
}
