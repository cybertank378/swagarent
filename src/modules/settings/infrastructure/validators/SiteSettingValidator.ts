// Files: src/modules/settings/infrastructure/validators/SiteSettingValidator.ts

import { z } from "zod";

export const UpdateSiteSettingSchema = z.object({
    companyName: z.string().trim().min(2, "Nama perusahaan minimal 2 karakter").max(120),
    email: z.email({ error: "Format email tidak valid" }),
    phone: z.string().trim().min(6, "Nomor telepon wajib diisi").max(30),
    whatsapp: z.string().trim().min(6, "Nomor WhatsApp wajib diisi").max(30),
    address: z.string().trim().min(5, "Alamat wajib diisi").max(300),
    city: z.string().trim().min(2, "Kota wajib diisi").max(80),
    province: z.string().trim().min(2, "Provinsi wajib diisi").max(80),
    operatingHours: z.string().trim().min(3, "Jam operasional wajib diisi").max(100),
    siteUrl: z.string().trim().url("URL situs harus valid (mis. https://swagarent.id)").max(200),
    seoTitle: z.string().trim().min(3, "Judul SEO minimal 3 karakter").max(160),
    seoTitleTemplate: z.string().trim().min(2, "Template judul wajib diisi").max(120),
    seoDescription: z
        .string()
        .trim()
        .min(10, "Deskripsi SEO minimal 10 karakter")
        .max(500, "Deskripsi SEO maksimal 500 karakter"),
    seoKeywords: z.array(z.string().trim().min(1).max(60)).max(30),
    ogImage: z
        .string()
        .trim()
        .max(500)
        .refine(
            (val) =>
                val === "" ||
                val.startsWith("/") ||
                val.startsWith("https://") ||
                val.startsWith("http://"),
            "OG Image harus berupa URL valid atau path relatif diawali '/'"
        ),
    twitterHandle: z.string().trim().max(60),
    googleSiteVerification: z.string().trim().max(200),
    googleAnalyticsId: z
        .string()
        .trim()
        .max(40)
        .refine(
            (val) => val === "" || /^G-[A-Z0-9]+$/i.test(val),
            "Format GA4 Measurement ID tidak valid (contoh: G-CKPMHRXLQB)"
        ),
    googleTagManagerId: z
        .string()
        .trim()
        .max(40)
        .refine(
            (val) => val === "" || /^GTM-[A-Z0-9]+$/i.test(val),
            "Format GTM ID tidak valid (contoh: GTM-PM2JHQ9K)"
        ),
    robotsIndex: z.boolean(),
    robotsFollow: z.boolean(),
});
