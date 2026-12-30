// Files: src/sections/profile/organisms/ProfileFormView.tsx

"use client";

import { type ChangeEvent, type FormEvent, useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiExternalLink, FiSave, FiUpload } from "react-icons/fi";

import { useProfileApi } from "@/modules/profile/presentation/hooks/useProfileApi";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";
import { CustomToast } from "@/shared-ui/components/CustomToast";
import FormControl from "@/shared-ui/components/Form/FormControl";
import FormLabel from "@/shared-ui/components/Form/FormLabel";
import TextField from "@/shared-ui/components/TextField";

export function ProfileFormView() {
    const api = useProfileApi();
    const apiRef = useRef(api);
    apiRef.current = api;

    const [loading, setLoading] = useState(true);
    const [identityType, setIdentityType] = useState<"KTP" | "SIM" | "PASSPORT">("KTP");
    const [identityNumber, setIdentityNumber] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [emergencyContact, setEmergencyContact] = useState("");
    const [guarantor, setGuarantor] = useState("");
    const [documentEndpoint, setDocumentEndpoint] = useState<string | null>(null);

    const loadProfile = useCallback(async () => {
        try {
            const data = await apiRef.current.get();
            if (data.identityType) setIdentityType(data.identityType);
            setIdentityNumber(data.identityNumber ?? "");
            setPhoneNumber(data.phoneNumber ?? "");
            setEmergencyContact(data.emergencyContact ?? "");
            setGuarantor(data.guarantor ?? "");
            setDocumentEndpoint(data.documentEndpoint);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal memuat profil";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadProfile();
    }, [loadProfile]);

    const handleSave = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        try {
            const data = await api.update({
                identityType,
                identityNumber: identityNumber.trim() || undefined,
                phoneNumber: phoneNumber.trim() || undefined,
                emergencyContact: emergencyContact.trim() || undefined,
                guarantor: guarantor.trim() || undefined,
            });
            setDocumentEndpoint(data.documentEndpoint);
            toast.custom(() => <CustomToast message="Profil berhasil diperbarui" />);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal menyimpan profil";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    const handleDocumentUpload = async (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;

        try {
            const result = await api.uploadDocument(file);
            setDocumentEndpoint(result.documentEndpoint);
            toast.custom(() => (
                <CustomToast message="Dokumen identitas berhasil diunggah ke storage privat" />
            ));
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal mengunggah dokumen";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                    Profil & Dokumen Verifikasi
                </h1>
                <p className="mt-1 text-sm text-gray-600">
                    Lengkapi data identitas dan unggah KTP/SIM ke storage privat yang hanya dapat
                    diakses Anda dan Admin.
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="border border-gray-200 lg:col-span-2">
                    {loading ? (
                        <div className="py-8 text-center text-sm text-gray-500">
                            Memuat profil...
                        </div>
                    ) : (
                        <form onSubmit={handleSave} className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <FormControl>
                                    <FormLabel htmlFor="profile-identity-type">
                                        Jenis Identitas
                                    </FormLabel>
                                    <select
                                        id="profile-identity-type"
                                        value={identityType}
                                        onChange={(e) =>
                                            setIdentityType(
                                                e.target.value as "KTP" | "SIM" | "PASSPORT"
                                            )
                                        }
                                        className="h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800"
                                    >
                                        <option value="KTP">KTP</option>
                                        <option value="SIM">SIM</option>
                                        <option value="PASSPORT">PASSPORT</option>
                                    </select>
                                </FormControl>
                                <TextField
                                    id="profile-identity-number"
                                    label="Nomor Identitas"
                                    placeholder="NIK / Nomor SIM"
                                    value={identityNumber}
                                    onChange={(e) => setIdentityNumber(e.target.value)}
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <TextField
                                    id="profile-phone"
                                    label="Nomor Telepon / WhatsApp"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                />
                                <TextField
                                    id="profile-emergency"
                                    label="Kontak Darurat"
                                    value={emergencyContact}
                                    onChange={(e) => setEmergencyContact(e.target.value)}
                                />
                            </div>

                            <TextField
                                id="profile-guarantor"
                                label="Penjamin (Opsional)"
                                value={guarantor}
                                onChange={(e) => setGuarantor(e.target.value)}
                            />

                            <div className="flex justify-end pt-2">
                                <Button type="submit" leftIcon={FiSave} loading={api.loading}>
                                    Simpan Profil
                                </Button>
                            </div>
                        </form>
                    )}
                </Card>

                <Card className="space-y-4 border border-gray-200">
                    <h2 className="text-base font-semibold text-gray-900">Dokumen KTP / SIM</h2>
                    <p className="text-xs text-gray-600">
                        Format JPG, PNG, atau WebP (maks. 5 MB). Disimpan pada prefix privat{" "}
                        <code>private/kyc/</code> dan diakses melalui endpoint berproteksi RBAC.
                    </p>

                    <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
                        <FiUpload size={16} />
                        <span>{api.loading ? "Mengunggah..." : "Unggah Dokumen"}</span>
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            disabled={api.loading}
                            onChange={handleDocumentUpload}
                            className="sr-only"
                        />
                    </label>

                    {documentEndpoint && (
                        <a
                            href={documentEndpoint}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                        >
                            <span>Lihat Dokumen Tersimpan</span>
                            <FiExternalLink size={14} />
                        </a>
                    )}
                </Card>
            </div>
        </div>
    );
}
