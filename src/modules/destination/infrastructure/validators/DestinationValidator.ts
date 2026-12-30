//Files: src/modules/destination/infrastructure/validators/DestinationValidator.ts

import { z } from "zod";

export const CreateDestinationSchema = z.object({
    title: z.string().min(3, "Judul paket minimal 3 karakter").max(120),
    image: z.string().min(1, "URL gambar destinasi wajib diisi"),
    highlights: z
        .array(z.string().min(1, "Nama tempat tidak boleh kosong"))
        .min(1, "Minimal 1 destinasi dalam paket"),
    sortOrder: z.coerce.number().int().min(0).optional(),
    isActive: z.boolean().optional(),
});

export const UpdateDestinationSchema = CreateDestinationSchema.extend({
    id: z.uuid("Format ID destinasi tidak valid"),
});

export const DeleteDestinationSchema = z.object({
    id: z.uuid("Format ID destinasi tidak valid"),
});
