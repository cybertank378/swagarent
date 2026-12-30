// Files: src/sections/destination/organisms/DestinationCreateView.tsx

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import toast from "react-hot-toast";
import { FiArrowLeft, FiSave } from "react-icons/fi";

import { CreateDestinationSchema } from "@/modules/destination/infrastructure/validators/DestinationValidator";
import { useDestinationApi } from "@/modules/destination/presentation/hooks/useDestinationApi";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";
import Checkbox from "@/shared-ui/components/Checkbox";
import { CustomToast } from "@/shared-ui/components/CustomToast";
import TextAreaField from "@/shared-ui/components/TextAreaField";
import TextField from "@/shared-ui/components/TextField";

export function DestinationCreateView() {
    const router = useRouter();
    const api = useDestinationApi();

    const [title, setTitle] = useState("");
    const [image, setImage] = useState("");
    const [highlightsText, setHighlightsText] = useState("");
    const [sortOrder, setSortOrder] = useState("0");
    const [isActive, setIsActive] = useState(true);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const highlights = highlightsText
            .split("\n")
            .map((line) => line.trim())
            .filter((line) => line.length > 0);

        const parsed = CreateDestinationSchema.safeParse({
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
            await api.create(parsed.data);
            toast.custom(() => <CustomToast message="Paket destinasi berhasil ditambahkan" />);
            router.push("/dashboard/destinations");
            router.refresh();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menambahkan destinasi";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                    Tambah Destinasi
                </h1>
                <Link href="/dashboard/destinations">
                    <Button variant="outline" color="secondary" size="sm" leftIcon={FiArrowLeft}>
                        Kembali
                    </Button>
                </Link>
            </div>

            <Card className="max-w-2xl border border-gray-200">
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <TextField
                        id="dest-title"
                        label="Judul Paket"
                        placeholder="Contoh: Paket Tour A"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        error={errors.title}
                        disabled={api.loading}
                    />
                    <TextField
                        id="dest-image"
                        label="URL Gambar"
                        placeholder="/assets/images/destinasi/borobudur.jpg"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        error={errors.image}
                        disabled={api.loading}
                    />
                    <TextAreaField
                        label="Daftar Tujuan (satu baris per tempat)"
                        placeholder={"Borobudur Temple\nLava Tour Merapi\nPrambanan Temple"}
                        value={highlightsText}
                        onChange={(e) => setHighlightsText(e.target.value)}
                        error={errors.highlights}
                        disabled={api.loading}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="w-32">
                            <TextField
                                id="dest-order"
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
                            Simpan Destinasi
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
