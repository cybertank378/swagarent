// Files: src/sections/auth/organisms/ForgotPasswordView.tsx

"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import toast from "react-hot-toast";
import { FiMail } from "react-icons/fi";

import { ForgotPasswordSchema } from "@/modules/auth/infrastructure/validators/AuthValidator";
import { useAuthApi } from "@/modules/auth/presentation/hooks/useAuthApi";
import { AuthCard } from "@/sections/auth/organisms/AuthCard";
import Button from "@/shared-ui/components/Button";
import { CustomToast } from "@/shared-ui/components/CustomToast";
import FormControl from "@/shared-ui/components/Form/FormControl";
import TextField from "@/shared-ui/components/TextField";

export function ForgotPasswordView() {
    const { forgotPassword, loading, error, clearError } = useAuthApi();

    const [email, setEmail] = useState("");
    const [emailError, setEmailError] = useState<string | undefined>();
    const [sent, setSent] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        clearError();

        const parsed = ForgotPasswordSchema.safeParse({ email: email.trim() });
        if (!parsed.success) {
            setEmailError(parsed.error.issues[0]?.message ?? "Format email tidak valid");
            return;
        }

        setEmailError(undefined);

        try {
            await forgotPassword(parsed.data);
            setSent(true);
            toast.custom(() => <CustomToast message="Tautan reset password telah dikirim" />);
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Gagal meminta reset password";
            toast.custom(() => <CustomToast message={message} type="error" />);
        }
    };

    return (
        <AuthCard
            title="Lupa Password"
            subtitle="Masukkan email terdaftar untuk menerima tautan reset password"
            footer={
                <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-700">
                    Kembali ke halaman login
                </Link>
            }
        >
            {sent ? (
                <div className="space-y-4 text-center">
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                        Jika email terdaftar, instruksi reset password telah dikirim ke kotak masuk
                        Anda.
                    </div>
                    <Link href="/reset-password" className="block">
                        <Button variant="outline" fullWidth>
                            Sudah punya token? Reset Password
                        </Button>
                    </Link>
                </div>
            ) : (
                <>
                    {error && (
                        <div
                            role="alert"
                            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
                        >
                            {error.message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                        <FormControl error={Boolean(emailError)}>
                            <TextField
                                id="forgot-password-email"
                                name="email"
                                type="email"
                                label="Email"
                                placeholder="nama@contoh.com"
                                autoComplete="email"
                                leftIcon={FiMail}
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (emailError) setEmailError(undefined);
                                }}
                                error={emailError}
                                disabled={loading}
                            />
                        </FormControl>

                        <Button type="submit" fullWidth size="lg" loading={loading}>
                            Kirim Tautan Reset
                        </Button>
                    </form>
                </>
            )}
        </AuthCard>
    );
}
