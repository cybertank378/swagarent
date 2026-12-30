// Files: src/app/api/customer/profile/route.ts

import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { handleZodError } from "@/core/errors/handleZodError";
import { sanitizePlainText } from "@/core/utils/sanitizeHtml";
import { ProfileRepository } from "@/modules/profile/infrastructure/repo/ProfileRepository";
import { requireAuth } from "@/security/policyEngine";
import { createStorageService, UploadFolder } from "@/shared/storage";

const profileRepo = new ProfileRepository();

const UpdateProfileSchema = z.object({
    identityType: z.enum(["KTP", "SIM", "PASSPORT"]).optional(),
    identityNumber: z.string().min(6, "Nomor identitas tidak valid").max(40).optional(),
    phoneNumber: z.string().min(8, "Nomor telepon tidak valid").max(30).optional(),
    emergencyContact: z.string().max(40).optional(),
    guarantor: z.string().max(120).optional(),
});

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export async function GET(request: NextRequest): Promise<Response> {
    const auth = await requireAuth(request);
    if (!auth.ok) return auth.response;

    const profile = await profileRepo.findByUserId(auth.user.sub);

    if (!profile) {
        return NextResponse.json({
            id: null,
            userId: auth.user.sub,
            identityType: null,
            identityNumber: null,
            phoneNumber: null,
            emergencyContact: null,
            guarantor: null,
            hasDocument: false,
            documentEndpoint: null,
        });
    }

    return NextResponse.json(profile);
}

export async function PUT(request: NextRequest): Promise<Response> {
    const auth = await requireAuth(request);
    if (!auth.ok) return auth.response;

    try {
        const body = UpdateProfileSchema.parse(await request.json());

        const profile = await profileRepo.upsertProfile(auth.user.sub, {
            identityType: body.identityType,
            identityNumber: body.identityNumber
                ? sanitizePlainText(body.identityNumber)
                : undefined,
            phoneNumber: body.phoneNumber ? sanitizePlainText(body.phoneNumber) : undefined,
            emergencyContact: body.emergencyContact
                ? sanitizePlainText(body.emergencyContact)
                : undefined,
            guarantor: body.guarantor ? sanitizePlainText(body.guarantor) : undefined,
        });

        return NextResponse.json(profile);
    } catch (error) {
        return handleZodError(error);
    }
}

export async function POST(request: NextRequest): Promise<Response> {
    const auth = await requireAuth(request);
    if (!auth.ok) return auth.response;

    try {
        const formData = await request.formData();
        const fileEntry = formData.get("file");

        if (!(fileEntry instanceof File)) {
            return NextResponse.json(
                { error: "BAD_REQUEST", message: "File dokumen KTP/SIM wajib dipilih" },
                { status: 400 }
            );
        }

        if (!ALLOWED_TYPES.has(fileEntry.type) || fileEntry.size > MAX_SIZE_BYTES) {
            return NextResponse.json(
                {
                    error: "BAD_REQUEST",
                    message: "Dokumen harus berformat JPG, PNG, atau WebP (maks. 5 MB)",
                },
                { status: 400 }
            );
        }

        const storage = createStorageService();
        const objectKey = await storage.upload(fileEntry, UploadFolder.PRIVATE_KYC);

        const profile = await profileRepo.upsertDocument(auth.user.sub, objectKey);

        return NextResponse.json(
            {
                id: profile.id,
                hasDocument: true,
                documentEndpoint: `/api/files/${profile.id}`,
            },
            { status: 201 }
        );
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Gagal mengunggah dokumen";
        return NextResponse.json({ error: "SERVER_ERROR", message }, { status: 500 });
    }
}
