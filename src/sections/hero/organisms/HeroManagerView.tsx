// Files: src/sections/hero/organisms/HeroManagerView.tsx
"use client";

import Image from "next/image";
import { type FormEvent, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiEdit2, FiPlus, FiTrash2, FiX } from "react-icons/fi";

import type { CreateHeroRequestDTO, HeroResponseDTO } from "@/modules/hero/domain/dto/HeroDTO";
import { CreateHeroSchema } from "@/modules/hero/infrastructure/validators/HeroValidator";
import { useHeroApi } from "@/modules/hero/presentation/hooks/useHeroApi";
import { CustomToast } from "@/shared-ui/components/CustomToast";

const EMPTY_FORM: CreateHeroRequestDTO = {
    title: "",
    subtitle: "",
    imageFront: "/assets/images/background/bg-car-hero2.webp",
    imageBack: "",
    ctaLabel: "Lihat Armada",
    ctaUrl: "/vehicle",
};

const INPUT_CLASS =
    "min-h-[42px] w-full rounded-xl border border-slate-200 bg-alabaster px-3 py-2 text-sm text-obsidian outline-none focus:border-obsidian focus:bg-white";

export function HeroManagerView() {
    const api = useHeroApi();
    const findAllRef = useRef(api.findAll);
    findAllRef.current = api.findAll;

    const [slides, setSlides] = useState<HeroResponseDTO[]>([]);
    const [loadingList, setLoadingList] = useState(true);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formOpen, setFormOpen] = useState(false);
    const [form, setForm] = useState<CreateHeroRequestDTO>(EMPTY_FORM);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const reload = async () => {
        setLoadingList(true);
        try {
            const data = await findAllRef.current();
            setSlides(data);
        } catch (err: unknown) {
            toast.custom(() => (
                <CustomToast
                    message={err instanceof Error ? err.message : "Gagal memuat slide hero"}
                    type="error"
                />
            ));
        } finally {
            setLoadingList(false);
        }
    };

    useEffect(() => {
        let active = true;
        const load = async () => {
            try {
                const data = await findAllRef.current();
                if (active) setSlides(data);
            } catch {
                // handled gracefully via empty state
            } finally {
                if (active) setLoadingList(false);
            }
        };
        void load();
        return () => {
            active = false;
        };
    }, []);

    const openCreate = () => {
        setEditingId(null);
        setForm(EMPTY_FORM);
        setErrors({});
        setFormOpen(true);
    };

    const openEdit = (slide: HeroResponseDTO) => {
        setEditingId(slide.id);
        setForm({
            title: slide.title,
            subtitle: slide.subtitle,
            imageFront: slide.imageFront,
            imageBack: slide.imageBack,
            ctaLabel: slide.ctaLabel,
            ctaUrl: slide.ctaUrl,
        });
        setErrors({});
        setFormOpen(true);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const parsed = CreateHeroSchema.safeParse(form);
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
            if (editingId) {
                await api.update(editingId, parsed.data);
                toast.custom(() => (
                    <CustomToast message="Slide hero berhasil diperbarui" type="success" />
                ));
            } else {
                await api.create(parsed.data);
                toast.custom(() => (
                    <CustomToast message="Slide hero berhasil ditambahkan" type="success" />
                ));
            }
            setFormOpen(false);
            await reload();
        } catch (err: unknown) {
            toast.custom(() => (
                <CustomToast
                    message={err instanceof Error ? err.message : "Gagal menyimpan slide hero"}
                    type="error"
                />
            ));
        }
    };

    const handleDelete = async (id: string, title: string) => {
        if (!window.confirm(`Hapus slide "${title}"?`)) return;
        try {
            await api.remove(id);
            toast.custom(() => (
                <CustomToast message="Slide hero berhasil dihapus" type="success" />
            ));
            await reload();
        } catch (err: unknown) {
            toast.custom(() => (
                <CustomToast
                    message={err instanceof Error ? err.message : "Gagal menghapus slide hero"}
                    type="error"
                />
            ));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                    <h1 className="font-display text-2xl font-extrabold text-obsidian">
                        Manajemen Hero Carousel
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Kelola slide utama yang tampil di halaman Beranda (`/`). Jika kosong,
                        halaman publik memakai 3 slide bawaan.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={openCreate}
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl bg-amberaccent px-4 font-display text-sm font-bold text-white transition-colors hover:bg-amberhover"
                >
                    <FiPlus className="h-4 w-4" aria-hidden="true" />
                    Tambah Slide
                </button>
            </div>

            {formOpen && (
                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <h2 className="font-display text-base font-bold text-obsidian">
                            {editingId ? "Edit Slide Hero" : "Tambah Slide Hero Baru"}
                        </h2>
                        <button
                            type="button"
                            onClick={() => setFormOpen(false)}
                            aria-label="Tutup form"
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-obsidian"
                        >
                            <FiX className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                            <label
                                htmlFor="hero-title"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Judul Utama
                            </label>
                            <input
                                id="hero-title"
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                placeholder="Armada Keluarga Premium untuk Setiap Rute."
                                className={INPUT_CLASS}
                            />
                            {errors.title && (
                                <p className="mt-1 text-xs text-red-600">{errors.title}</p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="hero-badge"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Label Badge (Opsional)
                            </label>
                            <input
                                id="hero-badge"
                                value={form.imageBack ?? ""}
                                onChange={(e) => setForm({ ...form, imageBack: e.target.value })}
                                placeholder="Mulai Rp 600rb / hari"
                                className={INPUT_CLASS}
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="hero-subtitle"
                            className="mb-1 block text-xs font-semibold text-obsidian"
                        >
                            Deskripsi Singkat
                        </label>
                        <textarea
                            id="hero-subtitle"
                            rows={2}
                            value={form.subtitle}
                            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                            placeholder="Kabin lapang, suspensi nyaman, dan inspeksi berkala resmi."
                            className="w-full rounded-xl border border-slate-200 bg-alabaster px-3 py-2 text-sm text-obsidian outline-none focus:border-obsidian focus:bg-white"
                        />
                        {errors.subtitle && (
                            <p className="mt-1 text-xs text-red-600">{errors.subtitle}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div>
                            <label
                                htmlFor="hero-image"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                URL Gambar Latar
                            </label>
                            <input
                                id="hero-image"
                                value={form.imageFront}
                                onChange={(e) => setForm({ ...form, imageFront: e.target.value })}
                                placeholder="/assets/images/background/bg-car-hero2.webp"
                                className={INPUT_CLASS}
                            />
                            {errors.imageFront && (
                                <p className="mt-1 text-xs text-red-600">{errors.imageFront}</p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="hero-cta-label"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Label Tombol CTA
                            </label>
                            <input
                                id="hero-cta-label"
                                value={form.ctaLabel}
                                onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })}
                                placeholder="Lihat Armada"
                                className={INPUT_CLASS}
                            />
                            {errors.ctaLabel && (
                                <p className="mt-1 text-xs text-red-600">{errors.ctaLabel}</p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="hero-cta-url"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Tautan Tombol CTA
                            </label>
                            <input
                                id="hero-cta-url"
                                value={form.ctaUrl}
                                onChange={(e) => setForm({ ...form, ctaUrl: e.target.value })}
                                placeholder="/vehicle"
                                className={INPUT_CLASS}
                            />
                            {errors.ctaUrl && (
                                <p className="mt-1 text-xs text-red-600">{errors.ctaUrl}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={() => setFormOpen(false)}
                            className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-obsidian hover:bg-slate-100"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={api.loading}
                            className="min-h-[40px] rounded-xl bg-obsidian px-5 text-sm font-bold text-white hover:bg-slate-800 disabled:opacity-60"
                        >
                            {api.loading
                                ? "Menyimpan..."
                                : editingId
                                  ? "Simpan Perubahan"
                                  : "Buat Slide"}
                        </button>
                    </div>
                </form>
            )}

            {loadingList ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                    Memuat data slide hero...
                </div>
            ) : slides.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                    <p className="text-sm font-semibold text-obsidian">
                        Belum ada slide hero tersimpan di database
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                        Klik tombol &ldquo;Tambah Slide&rdquo; untuk mengganti slide bawaan di
                        halaman utama.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {slides.map((slide) => (
                        <article
                            key={slide.id}
                            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
                        >
                            <div className="relative aspect-[16/9] bg-obsidian">
                                <Image
                                    src={slide.imageFront}
                                    alt={slide.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover opacity-80"
                                />
                                {slide.imageBack && (
                                    <span className="absolute top-3 left-3 rounded-md bg-amberaccent px-2.5 py-1 text-[10px] font-bold text-white uppercase">
                                        {slide.imageBack}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-1 flex-col p-4">
                                <h3 className="font-display text-base font-bold text-obsidian">
                                    {slide.title}
                                </h3>
                                <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                                    {slide.subtitle}
                                </p>
                                <p className="mt-3 text-[11px] font-medium text-slate-500">
                                    CTA: <strong className="text-obsidian">{slide.ctaLabel}</strong>{" "}
                                    → {slide.ctaUrl}
                                </p>
                                <div className="mt-auto flex gap-2 border-t border-slate-100 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => openEdit(slide)}
                                        className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-obsidian hover:bg-slate-100"
                                    >
                                        <FiEdit2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => void handleDelete(slide.id, slide.title)}
                                        className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100"
                                    >
                                        <FiTrash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
