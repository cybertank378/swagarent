// Files: src/modules/booking/infrastructure/http/BookingController.ts

import { type NextRequest, NextResponse } from "next/server";

import { handleZodError } from "@/core/errors/handleZodError";
import { HttpResultHandler } from "@/core/utils/HttpResultHandler";
import { RouteParamHelper } from "@/core/utils/RouteParamHelper";
import type { BookingService } from "@/modules/booking/application/services/BookingService";
import type { BookingRepository } from "@/modules/booking/infrastructure/repo/BookingRepository";
import {
    BookingFilterQuerySchema,
    CreateBookingSchema,
    UpdateBookingStatusSchema,
} from "@/modules/booking/infrastructure/validators/booking.validator";
import { logSecurityEvent } from "@/security/auditLogger";
import { requireAdmin, requireAuth } from "@/security/policyEngine";
import { ensureOwnerOrAdmin } from "@/security/scopeGuard";
import { createStorageService, UploadFolder } from "@/shared/storage";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export class BookingController {
    constructor(
        private readonly service: BookingService,
        private readonly repo: BookingRepository
    ) {}

    async findAll(request: NextRequest): Promise<Response> {
        const auth = await requireAuth(request);
        if (!auth.ok) return auth.response;

        try {
            const query = BookingFilterQuerySchema.parse({
                vehicleId: request.nextUrl.searchParams.get("vehicleId") ?? undefined,
                status: request.nextUrl.searchParams.get("status") ?? undefined,
            });

            const result = await this.service.findAll({
                ...query,
                userId: auth.user.role === "ADMIN" ? undefined : auth.user.sub,
            });

            return HttpResultHandler.handle(result);
        } catch (error) {
            return handleZodError(error);
        }
    }

    async findById(request: NextRequest, params: Promise<{ id: string }>): Promise<Response> {
        const auth = await requireAuth(request);
        if (!auth.ok) return auth.response;

        const id = await RouteParamHelper.id(params);
        const result = await this.service.findById(id);

        if (result.isFailure) {
            return HttpResultHandler.handle(result);
        }

        const booking = result.getValue();
        if (booking) {
            const access = ensureOwnerOrAdmin(
                auth.user,
                booking.userId,
                "Anda tidak memiliki izin melihat booking ini"
            );
            if (!access.ok) return access.response;
        }

        return HttpResultHandler.handle(result);
    }

    async create(request: NextRequest): Promise<Response> {
        const auth = await requireAuth(request);
        if (!auth.ok) return auth.response;

        try {
            const body = CreateBookingSchema.parse(await request.json());

            const result = await this.service.create({
                userId: auth.user.sub,
                vehicleId: body.vehicleId,
                startDate: body.startDate,
                endDate: body.endDate,
                serviceType: body.serviceType,
                customerName: body.customerName,
                customerPhone: body.customerPhone,
                pickupLocation: body.pickupLocation,
                notes: body.notes,
            });

            if (result.isFailure) {
                return HttpResultHandler.handle(result);
            }

            return NextResponse.json(result.getValue(), { status: 201 });
        } catch (error) {
            return handleZodError(error);
        }
    }

    async updateStatus(request: NextRequest, params: Promise<{ id: string }>): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const id = await RouteParamHelper.id(params);
            const body = UpdateBookingStatusSchema.parse(await request.json());

            const result = await this.service.updateStatus(id, body.status);
            if (result.isSuccess) {
                await logSecurityEvent({
                    userId: auth.user.sub,
                    action: "UPDATE_BOOKING_STATUS",
                    module: "booking",
                    entityId: id,
                    newData: { status: body.status },
                    userAgent: request.headers.get("user-agent"),
                });
            }
            return HttpResultHandler.handle(result);
        } catch (error) {
            return handleZodError(error);
        }
    }

    async delete(request: NextRequest, params: Promise<{ id: string }>): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        const id = await RouteParamHelper.id(params);
        const result = await this.service.delete(id);
        return HttpResultHandler.handle(result);
    }

    async uploadPayment(request: NextRequest, params: Promise<{ id: string }>): Promise<Response> {
        const auth = await requireAuth(request);
        if (!auth.ok) return auth.response;

        try {
            const { id } = await params;
            const booking = await this.repo.findForPayment(id);

            if (!booking) {
                return NextResponse.json(
                    { error: "NOT_FOUND", message: "Booking tidak ditemukan" },
                    { status: 404 }
                );
            }

            const access = ensureOwnerOrAdmin(auth.user, booking.userId);
            if (!access.ok) return access.response;

            const formData = await request.formData();
            const fileEntry = formData.get("file");
            const methodEntry = formData.get("method");
            const refEntry = formData.get("referenceNo");

            if (!(fileEntry instanceof File)) {
                return NextResponse.json(
                    { error: "BAD_REQUEST", message: "File bukti bayar wajib diunggah" },
                    { status: 400 }
                );
            }

            if (!ALLOWED_TYPES.has(fileEntry.type) || fileEntry.size > MAX_SIZE_BYTES) {
                return NextResponse.json(
                    {
                        error: "BAD_REQUEST",
                        message: "Bukti bayar harus JPG/PNG/WebP dan maksimal 5 MB",
                    },
                    { status: 400 }
                );
            }

            const method =
                typeof methodEntry === "string" && methodEntry.trim()
                    ? methodEntry.trim()
                    : "TRANSFER";
            const referenceNo =
                typeof refEntry === "string" && refEntry.trim() ? refEntry.trim() : null;

            const storage = createStorageService();
            const proofUrl = await storage.upload(fileEntry, UploadFolder.PRIVATE_KYC);

            const payment = await this.repo.createPayment({
                bookingId: booking.id,
                amount: booking.totalPrice,
                method,
                referenceNo,
                proofUrl,
            });

            return NextResponse.json(payment, { status: 201 });
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Gagal mengunggah bukti bayar";
            return NextResponse.json({ error: "SERVER_ERROR", message }, { status: 500 });
        }
    }
}
