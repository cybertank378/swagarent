// Files: src/modules/role/infrastructure/validators/RoleValidator.ts

import { z } from "zod";

export const CreateRoleSchema = z.object({
    code: z
        .string()
        .trim()
        .min(2, "Kode role minimal 2 karakter")
        .max(50, "Kode role maksimal 50 karakter")
        .regex(
            /^[A-Z0-9_]+$/,
            "Kode role hanya boleh menggunakan huruf kapital, angka, dan underscore"
        ),
    name: z
        .string()
        .trim()
        .min(2, "Nama role minimal 2 karakter")
        .max(100, "Nama role maksimal 100 karakter"),
    description: z
        .string()
        .trim()
        .max(300, "Deskripsi maksimal 300 karakter")
        .nullable()
        .optional(),
    permissionIds: z.array(z.string().uuid("ID permission tidak valid")).optional(),
});

export const UpdateRoleSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Nama role minimal 2 karakter")
        .max(100, "Nama role maksimal 100 karakter")
        .optional(),
    description: z
        .string()
        .trim()
        .max(300, "Deskripsi maksimal 300 karakter")
        .nullable()
        .optional(),
    permissionIds: z.array(z.string().uuid("ID permission tidak valid")).optional(),
});

export const CreatePermissionSchema = z.object({
    code: z
        .string()
        .trim()
        .min(2, "Kode permission minimal 2 karakter")
        .max(80, "Kode permission maksimal 80 karakter")
        .regex(
            /^[a-zA-Z0-9_:.-]+$/,
            "Kode permission hanya boleh berisi huruf, angka, titik, titik dua, strip, atau underscore"
        ),
    name: z
        .string()
        .trim()
        .min(2, "Nama permission minimal 2 karakter")
        .max(120, "Nama permission maksimal 120 karakter"),
    description: z
        .string()
        .trim()
        .max(300, "Deskripsi maksimal 300 karakter")
        .nullable()
        .optional(),
});

export const UpdatePermissionSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Nama permission minimal 2 karakter")
        .max(120, "Nama permission maksimal 120 karakter")
        .optional(),
    description: z
        .string()
        .trim()
        .max(300, "Deskripsi maksimal 300 karakter")
        .nullable()
        .optional(),
});
