// Files: src/modules/hero/infrastructure/validators/HeroValidator.ts

import { z } from "zod";

const safeUrlSchema = z
    .string()
    .trim()
    .min(1, { error: "URL wajib diisi" })
    .refine(
        (val) => val.startsWith("/") || val.startsWith("https://") || val.startsWith("http://"),
        { error: "URL harus diawali /, http://, atau https://" }
    );

export const CreateHeroSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, { error: "Judul minimal 3 karakter" })
        .max(160, { error: "Judul maksimal 160 karakter" }),
    subtitle: z
        .string()
        .trim()
        .min(5, { error: "Deskripsi minimal 5 karakter" })
        .max(400, { error: "Deskripsi maksimal 400 karakter" }),
    imageFront: safeUrlSchema,
    imageBack: z.string().trim().max(80, { error: "Label badge maksimal 80 karakter" }).optional(),
    ctaLabel: z
        .string()
        .trim()
        .min(2, { error: "Label tombol minimal 2 karakter" })
        .max(60, { error: "Label tombol maksimal 60 karakter" }),
    ctaUrl: safeUrlSchema,
});

export const UpdateHeroSchema = CreateHeroSchema.partial();
