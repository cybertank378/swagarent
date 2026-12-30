// Files: src/sections/destination/organisms/DestinationEditView.tsx

"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { type FormEvent, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiArrowLeft, FiSave } from "react-icons/fi";

import { UpdateDestinationSchema } from "@/modules/destination/infrastructure/validators/DestinationValidator";
import { useDestinationApi } from "@/modules/destination/presentation/hooks/useDestinationApi";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";
import Checkbox from "@/shared-ui/components/Checkbox";
import { CustomToast } from "@/shared-ui/components/CustomToast";
import TextAreaField from "@/shared-ui/components/TextAreaField";
import TextField from "@/shared-ui/components/TextField";

export function DestinationEditView() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const api = useDestinationApi();
    const apiRef = useRef(api);
    apiRef.current = api;

    const [loading, setLoading] = useState(true);
    const [title, setTitle] = useState("");
    const [image, setImage] = useState("");
    const [highlightsText, setHighlightsText] = useState("");
    const [sortOrder, setSortOrder] = useState("0");
    const [isActive, setIsActive] = useState(true);
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        const load = async () => {
            try {
                const data = await apiRef.current.findById(params.id);
                setTitle(data.title);
                setImage(data.image);
                setHighlightsText(data.highlights.join("\n"));
                setSortOrder(String(data.sortOrder));
                setIsActive(data.isActive);
            } catch (err: unknown) {
                const msg = err instanceof Error ? err.message : "Gagal memuat destinasi";
                toast.custom(() => <CustomToast message={msg} type="error" />);
            } finally {
                setLoading(false);
            }
        };
        void load();
    }, [params.id]);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const highlights = highlightsText
            .split("\n")
            .map((line) => line.trim())
            .filter((line) => line.length > 0);

        const parsed = UpdateDestinationSchema.safeParse({
            id: params.id,
            title: title.trim(),
            image: image.trim(),
            highlights,
            sortOrder: Number.parseInt(sortOrder, 10) || 0,
            isActive,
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
            toast.custom(() => <CustomToast message="Destinasi berhasil diperbarui" />);
            router.push(`/dashboard/destinations/${params.id}`);
            router.refresh();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal memperbarui destinasi";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    if (loading) {
        return <div className="py-12 text-center text-sm text-gray-500">Memuat form edit...</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Edit Destinasi</h1>
                <Link href="/dashboard/destinations">
                    <Button variant="outline" color="secondary" size="sm" leftIcon={FiArrowLeft}>
                        Kembali
                    </Button>
                </Link>
            </div>

            <Card className="max-w-2xl border border-gray-200">
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <TextField
                        id="edit-dest-title"
                        label="Judul Paket"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        error={errors.title}
                        disabled={api.loading}
                    />
                    <TextField
                        id="edit-dest-image"
                        label="URL Gambar"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        error={errors.image}
                        disabled={api.loading}
                    />
                    <TextAreaField
                        label="Daftar Tujuan (satu baris per tempat)"
                        value={highlightsText}
                        onChange={(e) => setHighlightsText(e.target.value)}
                        error={errors.highlights}
                        disabled={api.loading}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="w-32">
                            <TextField
                                id="edit-dest-order"
                                label="Urutan"
                                type="number"
                                min={0}
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value)}
                                disabled={api.loading}
                            />
                        </div>
                        <Checkbox
                            label="Tampilkan di halaman publik"
                            checked={isActive}
                            onChange={(e) => setIsActive(e.target.checked)}
                            disabled={api.loading}
                        />
                    </div>
                    <div className="flex justify-end pt-2">
                        <Button type="submit" leftIcon={FiSave} loading={api.loading}>
                            Simpan Perubahan
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
