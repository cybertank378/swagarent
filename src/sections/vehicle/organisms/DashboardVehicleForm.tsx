// Files: src/sections/vehicle/organisms/DashboardVehicleForm.tsx

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ChangeEvent, type FormEvent, useState } from "react";
import toast from "react-hot-toast";
import { FiArrowLeft, FiSave, FiUpload } from "react-icons/fi";

import { FuelType, TransmissionType, VehicleStatus, VehicleType } from "@/libs/enums";
import type { VehicleResponseDTO } from "@/modules/vehicle/domain/dto/VehicleResponseDTO";
import {
    CreateVehicleSchema,
    UpdateVehicleSchema,
    UploadVehicleBannerSchema,
} from "@/modules/vehicle/infrastructure/validators/VehicleValidator";
import { useVehicleApi } from "@/modules/vehicle/presentation/hooks/useVehicleApi";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";
import Checkbox from "@/shared-ui/components/Checkbox";
import { CustomToast } from "@/shared-ui/components/CustomToast";
import FormControl from "@/shared-ui/components/Form/FormControl";
import FormLabel from "@/shared-ui/components/Form/FormLabel";
import TextAreaField from "@/shared-ui/components/TextAreaField";
import TextField from "@/shared-ui/components/TextField";

interface DashboardVehicleFormProps {
    mode: "create" | "edit";
    initialVehicle?: VehicleResponseDTO;
}

interface FormState {
    name: string;
    subtitle: string;
    type: VehicleType;
    location: string;
    fuel: FuelType;
    transmission: TransmissionType;
    seats: string;
    pricePerDay: string;
    imageBanner: string;
    mileage: string;
    overview: string;
    status: VehicleStatus;
    isFeatured: boolean;
    isActive: boolean;
}

function createInitialState(vehicle?: VehicleResponseDTO): FormState {
    if (!vehicle) {
        return {
            name: "",
            subtitle: "",
            type: VehicleType.CAR,
            location: "",
            fuel: FuelType.BENSIN,
            transmission: TransmissionType.AUTOMATIC,
            seats: "5",
            pricePerDay: "350000",
            imageBanner: "",
            mileage: "",
            overview: "",
            status: VehicleStatus.AVAILABLE,
            isFeatured: false,
            isActive: true,
        };
    }

    return {
        name: vehicle.name,
        subtitle: vehicle.subtitle,
        type: vehicle.type,
        location: vehicle.location,
        fuel: vehicle.fuel,
        transmission: vehicle.transmission,
        seats: String(vehicle.seats),
        pricePerDay: String(vehicle.pricePerDay),
        imageBanner: vehicle.imageBanner,
        mileage: vehicle.mileage ?? "",
        overview: vehicle.overview,
        status: vehicle.status,
        isFeatured: vehicle.isFeatured,
        isActive: vehicle.isActive,
    };
}

export function DashboardVehicleForm({ mode, initialVehicle }: DashboardVehicleFormProps) {
    const router = useRouter();
    const api = useVehicleApi();
    const isEdit = mode === "edit" && Boolean(initialVehicle);

    const [form, setForm] = useState<FormState>(() => createInitialState(initialVehicle));
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [uploadingBanner, setUploadingBanner] = useState(false);

    const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        if (fieldErrors[key]) {
            setFieldErrors((prev) => {
                const next = { ...prev };
                delete next[key];
                return next;
            });
        }
    };

    const handleBannerUpload = async (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;

        const parsed = UploadVehicleBannerSchema.safeParse({ file });
        if (!parsed.success) {
            const msg = parsed.error.issues[0]?.message ?? "File banner tidak valid";
            toast.custom(() => <CustomToast message={msg} type="error" />);
            return;
        }

        setUploadingBanner(true);
        try {
            const result = await api.uploadBanner(parsed.data);
            updateField("imageBanner", result.url);
            toast.custom(() => <CustomToast message="Banner berhasil diunggah ke storage" />);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal mengunggah banner";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        } finally {
            setUploadingBanner(false);
        }
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const basePayload = {
            name: form.name.trim(),
            subtitle: form.subtitle.trim(),
            type: form.type,
            location: form.location.trim(),
            fuel: form.fuel,
            transmission: form.transmission,
            seats: Number.parseInt(form.seats, 10),
            pricePerDay: Number.parseInt(form.pricePerDay, 10),
            imageBanner: form.imageBanner.trim(),
            mileage: form.mileage.trim() || undefined,
            overview: form.overview.trim(),
            status: form.status,
            isFeatured: form.isFeatured,
            isActive: form.isActive,
        };

        const parsed =
            isEdit && initialVehicle
                ? UpdateVehicleSchema.safeParse({ id: initialVehicle.id, ...basePayload })
                : CreateVehicleSchema.safeParse(basePayload);

        if (!parsed.success) {
            const nextErrors: Record<string, string> = {};
            for (const issue of parsed.error.issues) {
                const key = String(issue.path[0] ?? "");
                if (key && !nextErrors[key]) {
                    nextErrors[key] = issue.message;
                }
            }
            setFieldErrors(nextErrors);
            toast.custom(() => (
                <CustomToast message="Periksa kembali isian form kendaraan" type="error" />
            ));
            return;
        }

        setFieldErrors({});

        try {
            if (isEdit && initialVehicle) {
                await api.updateVehicle({ id: initialVehicle.id, ...basePayload });
                toast.custom(() => <CustomToast message="Data kendaraan berhasil diperbarui" />);
                router.push(`/dashboard/vehicles/${initialVehicle.id}`);
            } else {
                const created = await api.createVehicle(basePayload);
                toast.custom(() => <CustomToast message="Kendaraan baru berhasil ditambahkan" />);
                router.push(`/dashboard/vehicles/${created.vehicle.id}/edit`);
            }
            router.refresh();
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menyimpan kendaraan";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    const selectClass =
        "h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                        {isEdit ? `Edit Armada: ${initialVehicle?.name}` : "Tambah Armada Baru"}
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">
                        Lengkapi informasi spesifikasi, tarif sewa, dan banner kendaraan.
                    </p>
                </div>

                <Link href="/dashboard/vehicles">
                    <Button variant="outline" color="secondary" size="sm" leftIcon={FiArrowLeft}>
                        Kembali
                    </Button>
                </Link>
            </div>

            <Card className="border border-gray-200">
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <TextField
                            id="vehicle-name"
                            label="Nama Kendaraan"
                            placeholder="Toyota Avanza Veloz"
                            value={form.name}
                            onChange={(e) => updateField("name", e.target.value)}
                            error={fieldErrors.name}
                            disabled={api.loading}
                        />
                        <TextField
                            id="vehicle-subtitle"
                            label="Subtitle"
                            placeholder="MPV Nyaman untuk Keluarga"
                            value={form.subtitle}
                            onChange={(e) => updateField("subtitle", e.target.value)}
                            error={fieldErrors.subtitle}
                            disabled={api.loading}
                        />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <FormControl>
                            <FormLabel htmlFor="vehicle-type">Tipe</FormLabel>
                            <select
                                id="vehicle-type"
                                value={form.type}
                                onChange={(e) => updateField("type", e.target.value as VehicleType)}
                                disabled={api.loading}
                                className={selectClass}
                            >
                                {Object.values(VehicleType).map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </FormControl>

                        <FormControl>
                            <FormLabel htmlFor="vehicle-fuel">Bahan Bakar</FormLabel>
                            <select
                                id="vehicle-fuel"
                                value={form.fuel}
                                onChange={(e) => updateField("fuel", e.target.value as FuelType)}
                                disabled={api.loading}
                                className={selectClass}
                            >
                                {Object.values(FuelType).map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </FormControl>

                        <FormControl>
                            <FormLabel htmlFor="vehicle-transmission">Transmisi</FormLabel>
                            <select
                                id="vehicle-transmission"
                                value={form.transmission}
                                onChange={(e) =>
                                    updateField("transmission", e.target.value as TransmissionType)
                                }
                                disabled={api.loading}
                                className={selectClass}
                            >
                                {Object.values(TransmissionType).map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </FormControl>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <TextField
                            id="vehicle-location"
                            label="Lokasi"
                            placeholder="Jakarta"
                            value={form.location}
                            onChange={(e) => updateField("location", e.target.value)}
                            error={fieldErrors.location}
                            disabled={api.loading}
                        />
                        <TextField
                            id="vehicle-seats"
                            label="Jumlah Kursi"
                            type="number"
                            min={1}
                            value={form.seats}
                            onChange={(e) => updateField("seats", e.target.value)}
                            error={fieldErrors.seats}
                            disabled={api.loading}
                        />
                        <TextField
                            id="vehicle-price"
                            label="Tarif / Hari (IDR)"
                            type="number"
                            min={0}
                            value={form.pricePerDay}
                            onChange={(e) => updateField("pricePerDay", e.target.value)}
                            error={fieldErrors.pricePerDay}
                            disabled={api.loading}
                        />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <FormControl>
                            <FormLabel htmlFor="vehicle-status">Status Armada</FormLabel>
                            <select
                                id="vehicle-status"
                                value={form.status}
                                onChange={(e) =>
                                    updateField("status", e.target.value as VehicleStatus)
                                }
                                disabled={api.loading}
                                className={selectClass}
                            >
                                {Object.values(VehicleStatus).map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </FormControl>
                        <TextField
                            id="vehicle-mileage"
                            label="Kilometer / Jarak Tempuh (Opsional)"
                            placeholder="Contoh: Unlimited"
                            value={form.mileage}
                            onChange={(e) => updateField("mileage", e.target.value)}
                            disabled={api.loading}
                        />
                    </div>

                    <div className="space-y-2">
                        <TextField
                            id="vehicle-banner"
                            label="URL Banner Kendaraan"
                            placeholder="Unggah gambar ke R2 / storage atau tempel URL"
                            value={form.imageBanner}
                            onChange={(e) => updateField("imageBanner", e.target.value)}
                            error={fieldErrors.imageBanner}
                            disabled={api.loading || uploadingBanner}
                        />
                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-indigo-500 px-3 py-1.5 text-xs font-medium text-indigo-600 hover:bg-indigo-50">
                            <FiUpload size={14} />
                            <span>{uploadingBanner ? "Mengunggah..." : "Unggah Banner"}</span>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleBannerUpload}
                                disabled={api.loading || uploadingBanner}
                                className="sr-only"
                            />
                        </label>
                    </div>

                    <TextAreaField
                        label="Deskripsi / Overview"
                        placeholder="Jelaskan kondisi kendaraan, keunggulan, dan fasilitas..."
                        value={form.overview}
                        onChange={(e) => updateField("overview", e.target.value)}
                        error={fieldErrors.overview}
                        disabled={api.loading}
                    />

                    <div className="flex flex-wrap items-center gap-6 pt-1">
                        <Checkbox
                            label="Tampilkan sebagai Unggulan (Featured)"
                            checked={form.isFeatured}
                            onChange={(e) => updateField("isFeatured", e.target.checked)}
                            disabled={api.loading}
                        />
                        <Checkbox
                            label="Aktif di Katalog"
                            checked={form.isActive}
                            onChange={(e) => updateField("isActive", e.target.checked)}
                            disabled={api.loading}
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-3">
                        <Link href="/dashboard/vehicles">
                            <Button variant="outline" color="secondary">
                                Batal
                            </Button>
                        </Link>
                        <Button
                            type="submit"
                            leftIcon={FiSave}
                            loading={api.loading || uploadingBanner}
                        >
                            {isEdit ? "Simpan Perubahan" : "Tambah Kendaraan"}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
