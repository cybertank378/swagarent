//Files: src/core/utils/http/extractFileFromRequest.ts

import type { NextRequest } from "next/server";
import { AppError } from "@/core/errors/AppError";

export async function extractFileFromRequest(req: NextRequest, fieldName = "file"): Promise<File> {
    const formData = await req.formData();
    const file = formData.get(fieldName);

    if (!(file instanceof File)) {
        throw new AppError("File tidak ditemukan.", 400, "FILE_NOT_FOUND");
    }

    return file;
}
