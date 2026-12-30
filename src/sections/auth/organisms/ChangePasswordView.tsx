// Files: src/sections/auth/organisms/ChangePasswordView.tsx

"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import toast from "react-hot-toast";
import { FiLock } from "react-icons/fi";
import { z } from "zod";

import { useAuthApi } from "@/modules/auth/presentation/hooks/useAuthApi";
import { AuthCard } from "@/sections/auth/organisms/AuthCard";
import Button from "@/shared-ui/components/Button";
import { CustomToast } from "@/shared-ui/components/CustomToast";
import FormControl from "@/shared-ui/components/Form/FormControl";
import TextField from "@/shared-ui/components/TextField";

const ChangePasswordFormSchema = z
    .object({
        currentPassword: z.string().min(1, { error: "Password saat ini wajib diisi" }),
        newPassword: z.string().min(6, { error: "Password baru minimal 6 karakter" }).max(100),
        confirmNewPassword: z.string().min(1, { error: "Konfirmasi password baru wajib diisi" }),
    })
    .refine((data) => data.newPassword === data.confirmNewPassword, {
        path: ["confirmNewPassword"],
        error: "Konfirmasi password tidak cocok",
    });

interface ChangePasswordFieldErrors {
    currentPassword?: string;
    newPassword?: string;
    confirmNewPassword?: string;
}

export function ChangePasswordView() {
    const { changePassword, loading, error, clearError } = useAuthApi();

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmNewPassword, setConfirmNewPassword] = useState("");
    const [fieldErrors, setFieldErrors] = useState<ChangePasswordFieldErrors>({});

    const clearFieldError = (field: keyof ChangePasswordFieldErrors) => {
        if (fieldErrors[field]) {
            setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        clearError();

        const parsed = ChangePasswordFormSchema.safeParse({
            currentPassword,
            newPassword,
            confirmNewPassword,
        });

        if (!parsed.success) {
            const nextErrors: ChangePasswordFieldErrors = {};
            for (const issue of parsed.error.issues) {
                const field = issue.path[0];
                if (field === "currentPassword" && !nextErrors.currentPassword) {
                    nextErrors.currentPassword = issue.message;
                }
                if (field === "newPassword" && !nextErrors.newPassword) {
                    nextErrors.newPassword = issue.message;
                }
                if (field === "confirmNewPassword" && !nextErrors.confirmNewPassword) {
                    nextErrors.confirmNewPassword = issue.message;
                }
            }
            setFieldErrors(nextErrors);
            return;
        }

        setFieldErrors({});

        try {
            await changePassword({
                userId: "",
                currentPassword: parsed.data.currentPassword,
                newPassword: parsed.data.newPassword,
                confirmNewPassword: parsed.data.confirmNewPassword,
            });
            setCurrentPassword("");
            setNewPassword("");
            setConfirmNewPassword("");
            toast.custom(() => <CustomToast message="Password berhasil diperbarui" />);
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Gagal mengubah password";
            toast.custom(() => <CustomToast message={message} type="error" />);
        }
    };

    return (
        <AuthCard
            title="Ubah Password"
            subtitle="Perbarui password akun Anda secara berkala untuk keamanan"
            footer={
                <Link href="/" className="font-medium text-indigo-600 hover:text-indigo-700">
                    Kembali ke beranda
                </Link>
            }
        >
            {error && (
                <div
                    role="alert"
                    className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
                >
                    {error.message}
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <FormControl error={Boolean(fieldErrors.currentPassword)}>
                    <TextField
                        id="change-current-password"
                        name="currentPassword"
                        type="password"
                        label="Password Saat Ini"
                        placeholder="Masukkan password saat ini"
                        autoComplete="current-password"
                        leftIcon={FiLock}
                        enablePasswordToggle
                        value={currentPassword}
                        onChange={(e) => {
                            setCurrentPassword(e.target.value);
                            clearFieldError("currentPassword");
                        }}
                        error={fieldErrors.currentPassword}
                        disabled={loading}
                    />
                </FormControl>

                <FormControl error={Boolean(fieldErrors.newPassword)}>
                    <TextField
                        id="change-new-password"
                        name="newPassword"
                        type="password"
                        label="Password Baru"
                        placeholder="Minimal 6 karakter"
                        autoComplete="new-password"
                        leftIcon={FiLock}
                        enablePasswordToggle
                        value={newPassword}
                        onChange={(e) => {
                            setNewPassword(e.target.value);
                            clearFieldError("newPassword");
                        }}
                        error={fieldErrors.newPassword}
                        disabled={loading}
                    />
                </FormControl>

                <FormControl error={Boolean(fieldErrors.confirmNewPassword)}>
                    <TextField
                        id="change-confirm-new-password"
                        name="confirmNewPassword"
                        type="password"
                        label="Konfirmasi Password Baru"
                        placeholder="Ulangi password baru"
                        autoComplete="new-password"
                        leftIcon={FiLock}
                        enablePasswordToggle
                        value={confirmNewPassword}
                        onChange={(e) => {
                            setConfirmNewPassword(e.target.value);
                            clearFieldError("confirmNewPassword");
                        }}
                        error={fieldErrors.confirmNewPassword}
                        disabled={loading}
                    />
                </FormControl>

                <Button type="submit" fullWidth size="lg" loading={loading}>
                    Ubah Password
                </Button>
            </form>
        </AuthCard>
    );
}
