//Files: src/sections/admin/vehicles/VehicleSubEntityPanel.tsx

"use client";

import clsx from "clsx";
import { type ChangeEvent, useState } from "react";
import toast from "react-hot-toast";
import { FiEdit2, FiImage, FiPlus, FiTrash2, FiUpload } from "react-icons/fi";

import type {
    VehicleDetailResponseDTO,
    VehicleExcludedResponseDTO,
    VehicleFaqResponseDTO,
    VehicleTermResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import {
    CreateVehicleExcludedSchema,
    CreateVehicleFaqSchema,
    CreateVehicleTermSchema,
    UploadVehicleGallerySchema,
} from "@/modules/vehicle/infrastructure/validators/VehicleValidator";
import { useVehicleApi } from "@/modules/vehicle/presentation/hooks/useVehicleApi";
import Button from "@/shared-ui/components/Button";
import { CustomToast } from "@/shared-ui/components/CustomToast";
import TextAreaField from "@/shared-ui/components/TextAreaField";
import TextField from "@/shared-ui/components/TextField";

type SubTab = "gallery" | "faq" | "terms" | "excluded";

interface VehicleSubEntityPanelProps {
    detail: VehicleDetailResponseDTO;
    onRefresh: () => Promise<void>;
}

const TABS: readonly { id: SubTab; label: string }[] = [
    { id: "gallery", label: "Galeri" },
    { id: "faq", label: "FAQ" },
    { id: "terms", label: "Syarat & Ketentuan" },
    { id: "excluded", label: "Tidak Termasuk" },
];

export function VehicleSubEntityPanel({ detail, onRefresh }: VehicleSubEntityPanelProps) {
    const api = useVehicleApi();
    const vehicleId = detail.vehicle.id;

    const [activeTab, setActiveTab] = useState<SubTab>("gallery");

    // FAQ form state
    const [faqQuestion, setFaqQuestion] = useState("");
    const [faqAnswer, setFaqAnswer] = useState("");
    const [editingFaqId, setEditingFaqId] = useState<string | null>(null);
    const [faqError, setFaqError] = useState<string | null>(null);

    // Term form state
    const [termContent, setTermContent] = useState("");
    const [editingTermId, setEditingTermId] = useState<string | null>(null);
    const [termError, setTermError] = useState<string | null>(null);

    // Excluded form state
    const [excludedContent, setExcludedContent] = useState("");
    const [editingExcludedId, setEditingExcludedId] = useState<string | null>(null);
    const [excludedError, setExcludedError] = useState<string | null>(null);

    /* =====================================================
     GALLERY
    ===================================================== */

    const handleGalleryUpload = async (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;

        const parsed = UploadVehicleGallerySchema.safeParse({
            vehicleId,
            file,
            sortOrder: detail.galleries.length,
        });

        if (!parsed.success) {
            const msg = parsed.error.issues[0]?.message ?? "File galeri tidak valid";
            toast.custom(() => <CustomToast message={msg} type="error" />);
            return;
        }

        try {
            await api.uploadGallery(parsed.data);
            toast.custom(() => <CustomToast message="Foto galeri berhasil diunggah" />);
            await onRefresh();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal mengunggah foto galeri";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    const handleDeleteGallery = async (id: string) => {
        try {
            await api.deleteGallery({ id });
            toast.custom(() => <CustomToast message="Foto galeri berhasil dihapus" />);
            await onRefresh();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menghapus foto galeri";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    /* =====================================================
     FAQ
    ===================================================== */

    const resetFaqForm = () => {
        setFaqQuestion("");
        setFaqAnswer("");
        setEditingFaqId(null);
        setFaqError(null);
    };

    const handleSaveFaq = async () => {
        const parsed = CreateVehicleFaqSchema.safeParse({
            vehicleId,
            question: faqQuestion.trim(),
            answer: faqAnswer.trim(),
            sortOrder: detail.faqs.length,
        });

        if (!parsed.success) {
            setFaqError(parsed.error.issues[0]?.message ?? "Data FAQ tidak valid");
            return;
        }

        setFaqError(null);

        try {
            if (editingFaqId) {
                await api.updateFaq({
                    id: editingFaqId,
                    vehicleId,
                    question: parsed.data.question,
                    answer: parsed.data.answer,
                });
                toast.custom(() => <CustomToast message="FAQ berhasil diperbarui" />);
            } else {
                await api.createFaq(parsed.data);
                toast.custom(() => <CustomToast message="FAQ berhasil ditambahkan" />);
            }
            resetFaqForm();
            await onRefresh();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menyimpan FAQ";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    const handleEditFaq = (faq: VehicleFaqResponseDTO) => {
        setEditingFaqId(faq.id);
        setFaqQuestion(faq.question);
        setFaqAnswer(faq.answer);
        setFaqError(null);
    };

    const handleDeleteFaq = async (id: string) => {
        try {
            await api.deleteFaq({ id });
            if (editingFaqId === id) resetFaqForm();
            toast.custom(() => <CustomToast message="FAQ berhasil dihapus" />);
            await onRefresh();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menghapus FAQ";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    /* =====================================================
     TERMS
    ===================================================== */

    const resetTermForm = () => {
        setTermContent("");
        setEditingTermId(null);
        setTermError(null);
    };

    const handleSaveTerm = async () => {
        const parsed = CreateVehicleTermSchema.safeParse({
            vehicleId,
            content: termContent.trim(),
            sortOrder: detail.terms.length,
        });

        if (!parsed.success) {
            setTermError(parsed.error.issues[0]?.message ?? "Konten syarat tidak valid");
            return;
        }

        setTermError(null);

        try {
            if (editingTermId) {
                await api.updateTerm({
                    id: editingTermId,
                    vehicleId,
                    content: parsed.data.content,
                });
                toast.custom(() => <CustomToast message="Syarat & ketentuan diperbarui" />);
            } else {
                await api.createTerm(parsed.data);
                toast.custom(() => <CustomToast message="Syarat & ketentuan ditambahkan" />);
            }
            resetTermForm();
            await onRefresh();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menyimpan syarat & ketentuan";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    const handleEditTerm = (term: VehicleTermResponseDTO) => {
        setEditingTermId(term.id);
        setTermContent(term.content);
        setTermError(null);
    };

    const handleDeleteTerm = async (id: string) => {
        try {
            await api.deleteTerm({ id });
            if (editingTermId === id) resetTermForm();
            toast.custom(() => <CustomToast message="Syarat & ketentuan dihapus" />);
            await onRefresh();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menghapus syarat & ketentuan";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    /* =====================================================
     EXCLUDED
    ===================================================== */

    const resetExcludedForm = () => {
        setExcludedContent("");
        setEditingExcludedId(null);
        setExcludedError(null);
    };

    const handleSaveExcluded = async () => {
        const parsed = CreateVehicleExcludedSchema.safeParse({
            vehicleId,
            content: excludedContent.trim(),
            sortOrder: detail.excluded.length,
        });

        if (!parsed.success) {
            setExcludedError(parsed.error.issues[0]?.message ?? "Data excluded tidak valid");
            return;
        }

        setExcludedError(null);

        try {
            if (editingExcludedId) {
                await api.updateExcluded({
                    id: editingExcludedId,
                    vehicleId,
                    content: parsed.data.content,
                });
                toast.custom(() => <CustomToast message="Item excluded diperbarui" />);
            } else {
                await api.createExcluded(parsed.data);
                toast.custom(() => <CustomToast message="Item excluded ditambahkan" />);
            }
            resetExcludedForm();
            await onRefresh();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menyimpan item excluded";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    const handleEditExcluded = (item: VehicleExcludedResponseDTO) => {
        setEditingExcludedId(item.id);
        setExcludedContent(item.content);
        setExcludedError(null);
    };

    const handleDeleteExcluded = async (id: string) => {
        try {
            await api.deleteExcluded({ id });
            if (editingExcludedId === id) resetExcludedForm();
            toast.custom(() => <CustomToast message="Item excluded dihapus" />);
            await onRefresh();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menghapus item excluded";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    return (
        <div className="mt-6 border-t border-gray-200 pt-5">
            <h3 className="text-sm font-semibold text-gray-900">Detail & Konten Pendukung</h3>

            <div className="mt-3 flex flex-wrap gap-2 border-b border-gray-200 pb-2">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={clsx(
                            "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                            activeTab === tab.id
                                ? "bg-indigo-100 text-indigo-700"
                                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                        )}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="mt-4">
                {activeTab === "gallery" && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <p className="text-xs text-gray-600">
                                Format: JPG, PNG, WebP (maks. 5 MB). Disimpan ke storage aktif.
                            </p>
                            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700">
                                <FiUpload size={14} />
                                <span>{api.loading ? "Mengunggah..." : "Unggah Foto"}</span>
                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleGalleryUpload}
                                    disabled={api.loading}
                                    className="sr-only"
                                />
                            </label>
                        </div>

                        {detail.galleries.length === 0 ? (
                            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 py-8 text-xs text-gray-500">
                                <FiImage size={24} className="mb-2 text-gray-400" />
                                Belum ada foto galeri
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                {detail.galleries.map((item) => (
                                    <div
                                        key={item.id}
                                        className="group relative overflow-hidden rounded-lg border border-gray-200"
                                    >
                                        <img
                                            src={item.imageUrl}
                                            alt={`Galeri ${detail.vehicle.name}`}
                                            className="h-28 w-full object-cover"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => handleDeleteGallery(item.id)}
                                            aria-label="Hapus foto galeri"
                                            disabled={api.loading}
                                            className="absolute right-2 top-2 rounded-md bg-red-600 p-1.5 text-white opacity-90 shadow hover:bg-red-700"
                                        >
                                            <FiTrash2 size={12} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "faq" && (
                    <div className="space-y-4">
                        <div className="space-y-3 rounded-lg bg-gray-50 p-3">
                            <TextField
                                label="Pertanyaan"
                                placeholder="Contoh: Apakah harga sudah termasuk BBM?"
                                value={faqQuestion}
                                onChange={(e) => setFaqQuestion(e.target.value)}
                                disabled={api.loading}
                            />
                            <TextAreaField
                                label="Jawaban"
                                placeholder="Tuliskan jawaban lengkap..."
                                value={faqAnswer}
                                onChange={(e) => setFaqAnswer(e.target.value)}
                                error={faqError ?? undefined}
                                disabled={api.loading}
                            />
                            <div className="flex items-center gap-2">
                                <Button
                                    size="sm"
                                    leftIcon={FiPlus}
                                    loading={api.loading}
                                    onClick={handleSaveFaq}
                                >
                                    {editingFaqId ? "Simpan Perubahan" : "Tambah FAQ"}
                                </Button>
                                {editingFaqId && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        color="secondary"
                                        onClick={resetFaqForm}
                                    >
                                        Batal
                                    </Button>
                                )}
                            </div>
                        </div>

                        {detail.faqs.length === 0 ? (
                            <p className="text-xs text-gray-500">Belum ada FAQ.</p>
                        ) : (
                            <ul className="space-y-2">
                                {detail.faqs.map((faq) => (
                                    <li
                                        key={faq.id}
                                        className="flex items-start justify-between gap-3 rounded-lg border border-gray-200 p-3"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium text-gray-900">
                                                {faq.question}
                                            </p>
                                            <p className="mt-0.5 text-xs text-gray-600">
                                                {faq.answer}
                                            </p>
                                        </div>
                                        <div className="flex shrink-0 gap-1">
                                            <button
                                                type="button"
                                                aria-label="Edit FAQ"
                                                onClick={() => handleEditFaq(faq)}
                                                className="rounded p-1.5 text-gray-500 hover:bg-gray-100 hover:text-indigo-600"
                                            >
                                                <FiEdit2 size={14} />
                                            </button>
                                            <button
                                                type="button"
                                                aria-label="Hapus FAQ"
                                                onClick={() => handleDeleteFaq(faq.id)}
                                                className="rounded p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600"
                                            >
                                                <FiTrash2 size={14} />
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}

                {activeTab === "terms" && (
                    <div className="space-y-4">
                        <div className="space-y-3 rounded-lg bg-gray-50 p-3">
                            <TextField
                                label="Syarat & Ketentuan"
                                placeholder="Contoh: Wajib memiliki SIM A aktif"
                                value={termContent}
                                onChange={(e) => setTermContent(e.target.value)}
                                error={termError ?? undefined}
                                disabled={api.loading}
                            />
                            <div className="flex items-center gap-2">
                                <Button
                                    size="sm"
                                    leftIcon={FiPlus}
                                    loading={api.loading}
                                    onClick={handleSaveTerm}
                                >
                                    {editingTermId ? "Simpan Perubahan" : "Tambah Syarat"}
                                </Button>
                                {editingTermId && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        color="secondary"
                                        onClick={resetTermForm}
                                    >
                                        Batal
                                    </Button>
                                )}
                            </div>
                        </div>

                        {detail.terms.length === 0 ? (
                            <p className="text-xs text-gray-500">Belum ada syarat & ketentuan.</p>
                        ) : (
                            <ul className="space-y-2">
                                {detail.terms.map((term) => (
                                    <li
                                        key={term.id}
                                        className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-3 py-2.5"
                                    >
                                        <span className="text-sm text-gray-800">
                                            {term.content}
                                        </span>
                                        <div className="flex shrink-0 gap-1">
                                            <button
                                                type="button"
                                                aria-label="Edit syarat"
                                                onClick={() => handleEditTerm(term)}
                                                className="rounded p-1.5 text-gray-500 hover:bg-gray-100 hover:text-indigo-600"
                                            >
                                                <FiEdit2 size={14} />
                                            </button>
                                            <button
                                                type="button"
                                                aria-label="Hapus syarat"
                                                onClick={() => handleDeleteTerm(term.id)}
                                                className="rounded p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600"
                                            >
                                                <FiTrash2 size={14} />
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}

                {activeTab === "excluded" && (
                    <div className="space-y-4">
                        <div className="space-y-3 rounded-lg bg-gray-50 p-3">
                            <TextField
                                label="Tidak Termasuk (Excluded)"
                                placeholder="Contoh: BBM, parkir, dan biaya tol"
                                value={excludedContent}
                                onChange={(e) => setExcludedContent(e.target.value)}
                                error={excludedError ?? undefined}
                                disabled={api.loading}
                            />
                            <div className="flex items-center gap-2">
                                <Button
                                    size="sm"
                                    leftIcon={FiPlus}
                                    loading={api.loading}
                                    onClick={handleSaveExcluded}
                                >
                                    {editingExcludedId ? "Simpan Perubahan" : "Tambah Excluded"}
                                </Button>
                                {editingExcludedId && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        color="secondary"
                                        onClick={resetExcludedForm}
                                    >
                                        Batal
                                    </Button>
                                )}
                            </div>
                        </div>

                        {detail.excluded.length === 0 ? (
                            <p className="text-xs text-gray-500">Belum ada item excluded.</p>
                        ) : (
                            <ul className="space-y-2">
                                {detail.excluded.map((item) => (
                                    <li
                                        key={item.id}
                                        className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-3 py-2.5"
                                    >
                                        <span className="text-sm text-gray-800">
                                            {item.content}
                                        </span>
                                        <div className="flex shrink-0 gap-1">
                                            <button
                                                type="button"
                                                aria-label="Edit excluded"
                                                onClick={() => handleEditExcluded(item)}
                                                className="rounded p-1.5 text-gray-500 hover:bg-gray-100 hover:text-indigo-600"
                                            >
                                                <FiEdit2 size={14} />
                                            </button>
                                            <button
                                                type="button"
                                                aria-label="Hapus excluded"
                                                onClick={() => handleDeleteExcluded(item.id)}
                                                className="rounded p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600"
                                            >
                                                <FiTrash2 size={14} />
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
