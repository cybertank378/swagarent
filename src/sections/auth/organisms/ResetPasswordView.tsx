// Files: src/sections/auth/organisms/ResetPasswordView.tsx

"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { type FormEvent, Suspense, useState } from "react";
import toast from "react-hot-toast";
import { FiKey, FiLock } from "react-icons/fi";

import { ResetPasswordSchema } from "@/modules/auth/infrastructure/validators/AuthValidator";
import { useAuthApi } from "@/modules/auth/presentation/hooks/useAuthApi";
import { AuthCard } from "@/sections/auth/organisms/AuthCard";
import Button from "@/shared-ui/components/Button";
import { CustomToast } from "@/shared-ui/components/CustomToast";
import FormControl from "@/shared-ui/components/Form/FormControl";
import TextField from "@/shared-ui/components/TextField";

interface ResetFieldErrors {
    token?: string;
    password?: string;
    confirmPassword?: string;
}

function ResetPasswordContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { resetPassword, loading, error, clearError } = useAuthApi();

    const [token, setToken] = useState(searchParams.get("token") ?? "");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [fieldErrors, setFieldErrors] = useState<ResetFieldErrors>({});

    const clearFieldError = (field: keyof ResetFieldErrors) => {
        if (fieldErrors[field]) {
            setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        clearError();

        const parsed = ResetPasswordSchema.safeParse({
            token: token.trim(),
            password,
            confirmPassword,
        });

        if (!parsed.success) {
            const nextErrors: ResetFieldErrors = {};
            for (const issue of parsed.error.issues) {
                const field = issue.path[0];
                if (field === "token" && !nextErrors.token) nextErrors.token = issue.message;
                if (field === "password" && !nextErrors.password) {
                    nextErrors.password = issue.message;
                }
                if (field === "confirmPassword" && !nextErrors.confirmPassword) {
                    nextErrors.confirmPassword = issue.message;
                }
            }
            setFieldErrors(nextErrors);
            return;
        }

        setFieldErrors({});

        try {
            await resetPassword(parsed.data);
            toast.custom(() => <CustomToast message="Password berhasil direset. Silakan login." />);
            router.push("/login");
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Gagal reset password";
            toast.custom(() => <CustomToast message={message} type="error" />);
        }
    };

    return (
        <AuthCard
            title="Reset Password"
            subtitle="Masukkan token dan password baru akun Anda"
            footer={
                <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-700">
                    Kembali ke halaman login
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
                <FormControl error={Boolean(fieldErrors.token)}>
                    <TextField
                        id="reset-token"
                        name="token"
                        type="text"
                        label="Token Reset"
                        placeholder="Masukkan token reset password"
                        leftIcon={FiKey}
                        value={token}
                        onChange={(e) => {
                            setToken(e.target.value);
                            clearFieldError("token");
                        }}
                        error={fieldErrors.token}
                        disabled={loading}
                    />
                </FormControl>

                <FormControl error={Boolean(fieldErrors.password)}>
                    <TextField
                        id="reset-password"
                        name="password"
                        type="password"
                        label="Password Baru"
                        placeholder="Minimal 6 karakter"
                        autoComplete="new-password"
                        leftIcon={FiLock}
                        enablePasswordToggle
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            clearFieldError("password");
                        }}
                        error={fieldErrors.password}
                        disabled={loading}
                    />
                </FormControl>

                <FormControl error={Boolean(fieldErrors.confirmPassword)}>
                    <TextField
                        id="reset-confirm-password"
                        name="confirmPassword"
                        type="password"
                        label="Konfirmasi Password Baru"
                        placeholder="Ulangi password baru"
                        autoComplete="new-password"
                        leftIcon={FiLock}
                        enablePasswordToggle
                        value={confirmPassword}
                        onChange={(e) => {
                            setConfirmPassword(e.target.value);
                            clearFieldError("confirmPassword");
                        }}
                        error={fieldErrors.confirmPassword}
                        disabled={loading}
                    />
                </FormControl>

                <Button type="submit" fullWidth size="lg" loading={loading}>
                    Simpan Password Baru
                </Button>
            </form>
        </AuthCard>
    );
}

export function ResetPasswordView() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center text-sm text-gray-500">
                    Memuat halaman reset password...
                </div>
            }
        >
            <ResetPasswordContent />
        </Suspense>
    );
}
