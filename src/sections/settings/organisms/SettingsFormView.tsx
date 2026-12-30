// Files: src/sections/settings/organisms/SettingsFormView.tsx

"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
    FiClock,
    FiGlobe,
    FiMail,
    FiMapPin,
    FiMessageCircle,
    FiPhone,
    FiSave,
    FiSearch,
} from "react-icons/fi";

import {
    DEFAULT_SITE_SETTING,
    type UpdateSiteSettingRequestDTO,
} from "@/modules/settings/domain/dto/SiteSettingDTO";
import { UpdateSiteSettingSchema } from "@/modules/settings/infrastructure/validators/SiteSettingValidator";
import { useSiteSettingApi } from "@/modules/settings/presentation/hooks/useSiteSettingApi";
import { CustomToast } from "@/shared-ui/components/CustomToast";

const INPUT_CLASS =
    "min-h-[42px] w-full rounded-xl border border-slate-200 bg-alabaster px-3.5 py-2 text-sm text-obsidian outline-none transition-colors placeholder:text-slate-400 focus:border-amberaccent focus:bg-white focus:ring-2 focus:ring-amberaccent/15 disabled:opacity-60";

const TEXTAREA_CLASS =
    "w-full rounded-xl border border-slate-200 bg-alabaster px-3.5 py-2.5 text-sm text-obsidian outline-none transition-colors placeholder:text-slate-400 focus:border-amberaccent focus:bg-white focus:ring-2 focus:ring-amberaccent/15 disabled:opacity-60";

function toFormState(data: UpdateSiteSettingRequestDTO): UpdateSiteSettingRequestDTO {
    return {
        companyName: data.companyName,
        email: data.email,
        phone: data.phone,
        whatsapp: data.whatsapp,
        address: data.address,
        city: data.city,
        province: data.province,
        operatingHours: data.operatingHours,
        siteUrl: data.siteUrl,
        seoTitle: data.seoTitle,
        seoTitleTemplate: data.seoTitleTemplate,
        seoDescription: data.seoDescription,
        seoKeywords: data.seoKeywords,
        ogImage: data.ogImage,
        twitterHandle: data.twitterHandle,
        googleSiteVerification: data.googleSiteVerification,
        googleAnalyticsId: data.googleAnalyticsId,
        googleTagManagerId: data.googleTagManagerId,
        robotsIndex: data.robotsIndex,
        robotsFollow: data.robotsFollow,
    };
}

export function SettingsFormView() {
    const api = useSiteSettingApi();
    const apiRef = useRef(api);
    apiRef.current = api;

    const [form, setForm] = useState<UpdateSiteSettingRequestDTO>(() =>
        toFormState(DEFAULT_SITE_SETTING)
    );
    const [keywordsText, setKeywordsText] = useState(() =>
        DEFAULT_SITE_SETTING.seoKeywords.join(", ")
    );
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        const load = async () => {
            try {
                const data = await apiRef.current.get();
                const safeKeywords = Array.isArray(data.seoKeywords)
                    ? data.seoKeywords
                    : DEFAULT_SITE_SETTING.seoKeywords;
                setForm({
                    ...toFormState(data),
                    seoKeywords: safeKeywords,
                });
                setKeywordsText(safeKeywords.join(", "));
            } catch (err: unknown) {
                const msg = err instanceof Error ? err.message : "Gagal memuat pengaturan situs";
                toast.custom(() => <CustomToast message={msg} type="error" />);
            } finally {
                setLoading(false);
            }
        };
        void load();
    }, []);

    const updateField = <K extends keyof UpdateSiteSettingRequestDTO>(
        key: K,
        value: UpdateSiteSettingRequestDTO[K]
    ) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) {
            setErrors((prev) => {
                const next = { ...prev };
                delete next[key];
                return next;
            });
        }
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const seoKeywords = keywordsText
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean);

        const parsed = UpdateSiteSettingSchema.safeParse({
            ...form,
            seoKeywords,
        });
        if (!parsed.success) {
            const nextErrors: Record<string, string> = {};
            for (const issue of parsed.error.issues) {
                const key = String(issue.path[0] ?? "");
                if (key && !nextErrors[key]) nextErrors[key] = issue.message;
            }
            setErrors(nextErrors);
            return;
        }

        setErrors({});
        try {
            await api.update(parsed.data);
            setForm(parsed.data);
            setKeywordsText(parsed.data.seoKeywords.join(", "));
            toast.custom(() => (
                <CustomToast message="Pengaturan situs & SEO berhasil disimpan" type="success" />
            ));
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menyimpan pengaturan";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    if (loading) {
        return (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
                Memuat pengaturan situs...
            </div>
        );
    }

    const displayHost =
        form.siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "") || "swagarent.id";

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* LEFT: FULL SECTIONED FORM */}
            <form onSubmit={handleSubmit} noValidate className="space-y-6 lg:col-span-8">
                {/* SECTION 1: IDENTITAS & KONTAK */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                    <div className="mb-5 border-b border-slate-100 pb-4">
                        <h2 className="font-display text-base font-bold text-obsidian">
                            Identitas Brand & Kontak
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Digunakan pada header, footer, halaman kontak, dan tautan WhatsApp
                            reservasi.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="setting-company"
                                className="mb-1.5 block text-xs font-semibold text-obsidian"
                            >
                                Nama Perusahaan
                            </label>
                            <input
                                id="setting-company"
                                value={form.companyName}
                                onChange={(e) => updateField("companyName", e.target.value)}
                                disabled={api.loading}
                                placeholder="Swaga Rent"
                                className={INPUT_CLASS}
                            />
                            {errors.companyName && (
                                <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="setting-email"
                                className="mb-1.5 block text-xs font-semibold text-obsidian"
                            >
                                Email Kontak
                            </label>
                            <input
                                id="setting-email"
                                type="email"
                                value={form.email}
                                onChange={(e) => updateField("email", e.target.value)}
                                disabled={api.loading}
                                placeholder="info@swagarent.com"
                                className={INPUT_CLASS}
                            />
                            {errors.email && (
                                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="setting-phone"
                                className="mb-1.5 block text-xs font-semibold text-obsidian"
                            >
                                Nomor Telepon
                            </label>
                            <input
                                id="setting-phone"
                                value={form.phone}
                                onChange={(e) => updateField("phone", e.target.value)}
                                disabled={api.loading}
                                placeholder="+62 852 8102 9678"
                                className={INPUT_CLASS}
                            />
                            {errors.phone && (
                                <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="setting-wa"
                                className="mb-1.5 block text-xs font-semibold text-obsidian"
                            >
                                Nomor WhatsApp Resmi
                            </label>
                            <input
                                id="setting-wa"
                                value={form.whatsapp}
                                onChange={(e) => updateField("whatsapp", e.target.value)}
                                disabled={api.loading}
                                placeholder="+62 852 8102 9678"
                                className={INPUT_CLASS}
                            />
                            {errors.whatsapp && (
                                <p className="mt-1 text-xs text-red-600">{errors.whatsapp}</p>
                            )}
                        </div>
                    </div>
                </section>

                {/* SECTION 2: LOKASI & JAM OPERASIONAL */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                    <div className="mb-5 border-b border-slate-100 pb-4">
                        <h2 className="font-display text-base font-bold text-obsidian">
                            Lokasi & Jam Operasional
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Ditampilkan pada halaman kontak dan informasi pengambilan armada.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label
                                htmlFor="setting-address"
                                className="mb-1.5 block text-xs font-semibold text-obsidian"
                            >
                                Alamat Lengkap
                            </label>
                            <textarea
                                id="setting-address"
                                rows={3}
                                value={form.address}
                                onChange={(e) => updateField("address", e.target.value)}
                                disabled={api.loading}
                                placeholder="Jl. Contoh No. 123, Kelurahan, Kecamatan"
                                className={TEXTAREA_CLASS}
                            />
                            {errors.address && (
                                <p className="mt-1 text-xs text-red-600">{errors.address}</p>
                            )}
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div>
                                <label
                                    htmlFor="setting-city"
                                    className="mb-1.5 block text-xs font-semibold text-obsidian"
                                >
                                    Kota / Kabupaten
                                </label>
                                <input
                                    id="setting-city"
                                    value={form.city}
                                    onChange={(e) => updateField("city", e.target.value)}
                                    disabled={api.loading}
                                    className={INPUT_CLASS}
                                />
                                {errors.city && (
                                    <p className="mt-1 text-xs text-red-600">{errors.city}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="setting-province"
                                    className="mb-1.5 block text-xs font-semibold text-obsidian"
                                >
                                    Provinsi
                                </label>
                                <input
                                    id="setting-province"
                                    value={form.province}
                                    onChange={(e) => updateField("province", e.target.value)}
                                    disabled={api.loading}
                                    className={INPUT_CLASS}
                                />
                                {errors.province && (
                                    <p className="mt-1 text-xs text-red-600">{errors.province}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="setting-hours"
                                    className="mb-1.5 block text-xs font-semibold text-obsidian"
                                >
                                    Jam Operasional
                                </label>
                                <input
                                    id="setting-hours"
                                    value={form.operatingHours}
                                    onChange={(e) => updateField("operatingHours", e.target.value)}
                                    disabled={api.loading}
                                    placeholder="08:00 - 22:00 WIB"
                                    className={INPUT_CLASS}
                                />
                                {errors.operatingHours && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.operatingHours}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: PENGATURAN SEO & META TAG */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                    <div className="mb-5 border-b border-slate-100 pb-4">
                        <h2 className="font-display text-base font-bold text-obsidian">
                            Pengaturan SEO & Meta Tag
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Tersimpan di database dan langsung diterapkan pada tag meta, Open Graph,
                            Twitter Card, dan robots seluruh halaman publik.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="seo-title"
                                    className="mb-1.5 block text-xs font-semibold text-obsidian"
                                >
                                    Judul SEO Default
                                </label>
                                <input
                                    id="seo-title"
                                    value={form.seoTitle}
                                    onChange={(e) => updateField("seoTitle", e.target.value)}
                                    disabled={api.loading}
                                    placeholder="Swaga Rent - Rental Mobil Jabodetabek"
                                    className={INPUT_CLASS}
                                />
                                {errors.seoTitle && (
                                    <p className="mt-1 text-xs text-red-600">{errors.seoTitle}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="seo-title-template"
                                    className="mb-1.5 block text-xs font-semibold text-obsidian"
                                >
                                    Template Judul Halaman
                                </label>
                                <input
                                    id="seo-title-template"
                                    value={form.seoTitleTemplate}
                                    onChange={(e) =>
                                        updateField("seoTitleTemplate", e.target.value)
                                    }
                                    disabled={api.loading}
                                    placeholder="%s | Swaga Rent"
                                    className={`${INPUT_CLASS} font-mono`}
                                />
                                {errors.seoTitleTemplate && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.seoTitleTemplate}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div>
                            <div className="mb-1.5 flex items-center justify-between">
                                <label
                                    htmlFor="seo-description"
                                    className="text-xs font-semibold text-obsidian"
                                >
                                    Meta Description
                                </label>
                                <span
                                    className={`text-[11px] font-medium ${
                                        form.seoDescription.length > 160
                                            ? "text-amberhover"
                                            : "text-slate-400"
                                    }`}
                                >
                                    {form.seoDescription.length} / 160 disarankan
                                </span>
                            </div>
                            <textarea
                                id="seo-description"
                                rows={3}
                                value={form.seoDescription}
                                onChange={(e) => updateField("seoDescription", e.target.value)}
                                disabled={api.loading}
                                className={TEXTAREA_CLASS}
                            />
                            {errors.seoDescription && (
                                <p className="mt-1 text-xs text-red-600">{errors.seoDescription}</p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="seo-keywords"
                                className="mb-1.5 block text-xs font-semibold text-obsidian"
                            >
                                Keywords (pisahkan dengan koma)
                            </label>
                            <textarea
                                id="seo-keywords"
                                rows={2}
                                value={keywordsText}
                                onChange={(e) => setKeywordsText(e.target.value)}
                                disabled={api.loading}
                                placeholder="Swaga Rent, Rental Mobil, Sewa Mobil Jakarta"
                                className={TEXTAREA_CLASS}
                            />
                            {errors.seoKeywords && (
                                <p className="mt-1 text-xs text-red-600">{errors.seoKeywords}</p>
                            )}
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="seo-site-url"
                                    className="mb-1.5 block text-xs font-semibold text-obsidian"
                                >
                                    URL Situs (Canonical)
                                </label>
                                <input
                                    id="seo-site-url"
                                    type="url"
                                    value={form.siteUrl}
                                    onChange={(e) => updateField("siteUrl", e.target.value)}
                                    disabled={api.loading}
                                    placeholder="https://swagarent.id"
                                    className={`${INPUT_CLASS} font-mono`}
                                />
                                {errors.siteUrl && (
                                    <p className="mt-1 text-xs text-red-600">{errors.siteUrl}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="seo-og-image"
                                    className="mb-1.5 block text-xs font-semibold text-obsidian"
                                >
                                    URL OG Image (Opsional)
                                </label>
                                <input
                                    id="seo-og-image"
                                    value={form.ogImage}
                                    onChange={(e) => updateField("ogImage", e.target.value)}
                                    disabled={api.loading}
                                    placeholder="Kosongkan untuk OG otomatis"
                                    className={`${INPUT_CLASS} font-mono`}
                                />
                                {errors.ogImage && (
                                    <p className="mt-1 text-xs text-red-600">{errors.ogImage}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="seo-twitter"
                                    className="mb-1.5 block text-xs font-semibold text-obsidian"
                                >
                                    Twitter / X Handle
                                </label>
                                <input
                                    id="seo-twitter"
                                    value={form.twitterHandle}
                                    onChange={(e) => updateField("twitterHandle", e.target.value)}
                                    disabled={api.loading}
                                    placeholder="@swagarent"
                                    className={INPUT_CLASS}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="seo-gsc"
                                    className="mb-1.5 block text-xs font-semibold text-obsidian"
                                >
                                    Google Site Verification
                                </label>
                                <input
                                    id="seo-gsc"
                                    value={form.googleSiteVerification}
                                    onChange={(e) =>
                                        updateField("googleSiteVerification", e.target.value)
                                    }
                                    disabled={api.loading}
                                    placeholder="Kode verifikasi GSC (opsional)"
                                    className={`${INPUT_CLASS} font-mono`}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="seo-ga-id"
                                    className="mb-1.5 block text-xs font-semibold text-obsidian"
                                >
                                    Google Analytics ID (GA4)
                                </label>
                                <input
                                    id="seo-ga-id"
                                    value={form.googleAnalyticsId}
                                    onChange={(e) =>
                                        updateField("googleAnalyticsId", e.target.value)
                                    }
                                    disabled={api.loading}
                                    placeholder="G-CKPMHRXLQB"
                                    className={`${INPUT_CLASS} font-mono`}
                                />
                                {errors.googleAnalyticsId && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.googleAnalyticsId}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="seo-gtm-id"
                                    className="mb-1.5 block text-xs font-semibold text-obsidian"
                                >
                                    Google Tag Manager ID (GTM)
                                </label>
                                <input
                                    id="seo-gtm-id"
                                    value={form.googleTagManagerId}
                                    onChange={(e) =>
                                        updateField("googleTagManagerId", e.target.value)
                                    }
                                    disabled={api.loading}
                                    placeholder="GTM-PM2JHQ9K"
                                    className={`${INPUT_CLASS} font-mono`}
                                />
                                {errors.googleTagManagerId && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.googleTagManagerId}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-alabaster px-4 py-3 text-xs">
                                <span>
                                    <span className="block font-bold text-obsidian">
                                        Izinkan Indexing (robots: index)
                                    </span>
                                    <span className="text-slate-500">
                                        Tampilkan situs di hasil pencarian Google
                                    </span>
                                </span>
                                <input
                                    type="checkbox"
                                    checked={form.robotsIndex}
                                    onChange={(e) => updateField("robotsIndex", e.target.checked)}
                                    className="h-4 w-4 accent-amberaccent"
                                />
                            </label>

                            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-alabaster px-4 py-3 text-xs">
                                <span>
                                    <span className="block font-bold text-obsidian">
                                        Ikuti Tautan (robots: follow)
                                    </span>
                                    <span className="text-slate-500">
                                        Izinkan crawler menelusuri tautan internal
                                    </span>
                                </span>
                                <input
                                    type="checkbox"
                                    checked={form.robotsFollow}
                                    onChange={(e) => updateField("robotsFollow", e.target.checked)}
                                    className="h-4 w-4 accent-amberaccent"
                                />
                            </label>
                        </div>
                    </div>
                </section>

                {/* ACTION BAR */}
                <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                    <p className="text-xs text-slate-500">
                        Perubahan akan langsung tercatat pada Log Audit dan diperbarui di situs
                        publik.
                    </p>
                    <button
                        type="submit"
                        disabled={api.loading}
                        className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl bg-amberaccent px-6 font-display text-sm font-bold text-white transition-colors hover:bg-amberhover disabled:opacity-60"
                    >
                        <FiSave className="h-4 w-4" aria-hidden="true" />
                        {api.loading ? "Menyimpan..." : "Simpan Pengaturan"}
                    </button>
                </div>
            </form>

            {/* RIGHT: LIVE PREVIEW CARDS */}
            <aside className="lg:col-span-4">
                <div className="sticky top-24 space-y-4">
                    {/* PUBLIC COMPANY PREVIEW */}
                    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-b from-obsidian to-[#0B1220] p-6 text-white shadow-lg">
                        <div className="mb-4 flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-amberaccent/40 bg-amberaccent/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-amberaccent uppercase">
                                <FiGlobe className="h-3 w-3" aria-hidden="true" />
                                Pratinjau Publik
                            </span>
                            <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        </div>

                        <h3 className="font-display text-xl font-extrabold tracking-tight text-white">
                            {form.companyName || "Nama Perusahaan"}
                        </h3>
                        <p className="mt-1 text-xs text-slate-400">
                            {form.city || "Kota"}
                            {form.province ? `, ${form.province}` : ""}
                        </p>

                        <ul className="mt-5 space-y-3 border-t border-white/10 pt-5 text-xs text-slate-300">
                            <li className="flex items-start gap-2.5">
                                <FiMail
                                    className="mt-0.5 h-4 w-4 shrink-0 text-amberaccent"
                                    aria-hidden="true"
                                />
                                <span className="break-all">{form.email || "—"}</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <FiPhone
                                    className="mt-0.5 h-4 w-4 shrink-0 text-amberaccent"
                                    aria-hidden="true"
                                />
                                <span>{form.phone || "—"}</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <FiMessageCircle
                                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                                    aria-hidden="true"
                                />
                                <span>WhatsApp: {form.whatsapp || "—"}</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <FiClock
                                    className="mt-0.5 h-4 w-4 shrink-0 text-amberaccent"
                                    aria-hidden="true"
                                />
                                <span>{form.operatingHours || "—"}</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <FiMapPin
                                    className="mt-0.5 h-4 w-4 shrink-0 text-amberaccent"
                                    aria-hidden="true"
                                />
                                <span className="leading-relaxed">{form.address || "—"}</span>
                            </li>
                        </ul>
                    </div>

                    {/* GOOGLE SERP PREVIEW */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="mb-3 flex items-center gap-2 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                            <FiSearch className="h-3.5 w-3.5 text-amberaccent" aria-hidden="true" />
                            Pratinjau Hasil Google
                        </div>
                        <p className="truncate text-[11px] text-slate-500">{displayHost}</p>
                        <p className="mt-0.5 line-clamp-2 text-base leading-snug font-semibold text-[#1a0dab]">
                            {form.seoTitle || "Judul SEO Default"}
                        </p>
                        <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-slate-600">
                            {form.seoDescription ||
                                "Deskripsi singkat situs Anda akan tampil di sini."}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700">
                                {form.robotsIndex ? "index" : "noindex"}
                            </span>
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700">
                                {form.robotsFollow ? "follow" : "nofollow"}
                            </span>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
}
