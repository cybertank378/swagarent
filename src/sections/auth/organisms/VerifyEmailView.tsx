// Files: src/sections/auth/organisms/VerifyEmailView.tsx

"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type FormEvent, Suspense, useState } from "react";
import toast from "react-hot-toast";
import { FiKey } from "react-icons/fi";

import { VerifyEmailSchema } from "@/modules/auth/infrastructure/validators/AuthValidator";
import { useAuthApi } from "@/modules/auth/presentation/hooks/useAuthApi";
import { AuthCard } from "@/sections/auth/organisms/AuthCard";
import Button from "@/shared-ui/components/Button";
import { CustomToast } from "@/shared-ui/components/CustomToast";
import FormControl from "@/shared-ui/components/Form/FormControl";
import TextField from "@/shared-ui/components/TextField";

function VerifyEmailContent() {
    const searchParams = useSearchParams();
    const { verifyEmail, loading, error, clearError } = useAuthApi();

    const [token, setToken] = useState(searchParams.get("token") ?? "");
    const [tokenError, setTokenError] = useState<string | undefined>();
    const [verified, setVerified] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        clearError();

        const parsed = VerifyEmailSchema.safeParse({ token: token.trim() });
        if (!parsed.success) {
            setTokenError(parsed.error.issues[0]?.message ?? "Token tidak valid");
            return;
        }

        setTokenError(undefined);

        try {
            await verifyEmail(parsed.data);
            setVerified(true);
            toast.custom(() => <CustomToast message="Email berhasil diverifikasi" />);
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Verifikasi email gagal";
            toast.custom(() => <CustomToast message={message} type="error" />);
        }
    };

    return (
        <AuthCard
            title="Verifikasi Email"
            subtitle="Masukkan token verifikasi yang dikirimkan ke email Anda"
            footer={
                <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-700">
                    Kembali ke halaman login
                </Link>
            }
        >
            {verified ? (
                <div className="space-y-4 text-center">
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                        Alamat email Anda telah berhasil diverifikasi.
                    </div>
                    <Link href="/login" className="block">
                        <Button fullWidth size="lg">
                            Lanjut ke Login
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
                        <FormControl error={Boolean(tokenError)}>
                            <TextField
                                id="verify-email-token"
                                name="token"
                                type="text"
                                label="Token Verifikasi"
                                placeholder="Masukkan token verifikasi"
                                leftIcon={FiKey}
                                value={token}
                                onChange={(e) => {
                                    setToken(e.target.value);
                                    if (tokenError) setTokenError(undefined);
                                }}
                                error={tokenError}
                                disabled={loading}
                            />
                        </FormControl>

                        <Button type="submit" fullWidth size="lg" loading={loading}>
                            Verifikasi Email
                        </Button>
                    </form>
                </>
            )}
        </AuthCard>
    );
}

export function VerifyEmailView() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center text-sm text-gray-500">
                    Memuat halaman verifikasi...
                </div>
            }
        >
            <VerifyEmailContent />
        </Suspense>
    );
}
