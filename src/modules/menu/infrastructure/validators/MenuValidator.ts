// Files: src/modules/menu/infrastructure/validators/MenuValidator.ts

import { z } from "zod";

export const CreateMenuSchema = z.object({
    code: z
        .string()
        .trim()
        .min(2, "Kode menu minimal 2 karakter")
        .max(60, "Kode menu maksimal 60 karakter")
        .regex(
            /^[a-zA-Z0-9_-]+$/,
            "Kode menu hanya boleh berisi huruf, angka, strip, atau underscore"
        ),
    label: z
        .string()
        .trim()
        .min(2, "Label menu minimal 2 karakter")
        .max(100, "Label menu maksimal 100 karakter"),
    path: z
        .string()
        .trim()
        .min(1, "Path menu wajib diisi")
        .refine((val) => val.startsWith("/"), "Path menu harus diawali dengan '/'"),
    icon: z.string().trim().max(60, "Nama ikon maksimal 60 karakter").nullable().optional(),
    parentId: z.string().uuid("ID parent menu tidak valid").nullable().optional(),
    sortOrder: z.coerce
        .number()
        .int("Urutan harus berupa bilangan bulat")
        .min(0, "Urutan minimal 0")
        .max(9999, "Urutan maksimal 9999")
        .optional(),
    permissionIds: z.array(z.string().uuid("ID permission tidak valid")).optional(),
});

export const UpdateMenuSchema = z.object({
    label: z
        .string()
        .trim()
        .min(2, "Label menu minimal 2 karakter")
        .max(100, "Label menu maksimal 100 karakter")
        .optional(),
    path: z
        .string()
        .trim()
        .min(1, "Path menu wajib diisi")
        .refine((val) => val.startsWith("/"), "Path menu harus diawali dengan '/'")
        .optional(),
    icon: z.string().trim().max(60, "Nama ikon maksimal 60 karakter").nullable().optional(),
    parentId: z.string().uuid("ID parent menu tidak valid").nullable().optional(),
    sortOrder: z.coerce
        .number()
        .int("Urutan harus berupa bilangan bulat")
        .min(0, "Urutan minimal 0")
        .max(9999, "Urutan maksimal 9999")
        .optional(),
    permissionIds: z.array(z.string().uuid("ID permission tidak valid")).optional(),
});
