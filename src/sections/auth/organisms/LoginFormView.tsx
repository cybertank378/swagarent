// Files: src/sections/auth/organisms/LoginFormView.tsx

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import toast from "react-hot-toast";
import { FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";

import { LoginSchema } from "@/modules/auth/infrastructure/validators/AuthValidator";
import { useAuthApi } from "@/modules/auth/presentation/hooks/useAuthApi";
import { AuthCard } from "@/sections/auth/organisms/AuthCard";
import { CustomToast } from "@/shared-ui/components/CustomToast";

interface LoginFieldErrors {
    email?: string;
    password?: string;
}

export function LoginFormView() {
    const router = useRouter();
    const { login, loading, error, clearError } = useAuthApi();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        clearError();

        const parsed = LoginSchema.safeParse({ email, password });

        if (!parsed.success) {
            const nextErrors: LoginFieldErrors = {};
            for (const issue of parsed.error.issues) {
                const field = issue.path[0];
                if (field === "email" && !nextErrors.email) nextErrors.email = issue.message;
                if (field === "password" && !nextErrors.password) {
                    nextErrors.password = issue.message;
                }
            }
            setFieldErrors(nextErrors);
            return;
        }

        setFieldErrors({});

        try {
            await login(parsed.data);
            toast.custom(() => <CustomToast message="Login berhasil" type="success" />);
            router.push("/dashboard");
            router.refresh();
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Email atau password tidak valid";
            toast.custom(() => <CustomToast message={message} type="error" />);
        }
    };

    return (
        <AuthCard
            title="Masuk ke Akun"
            subtitle="Kelola pemesanan dan riwayat sewa kendaraan Anda"
            footer={
                <p>
                    Belum punya akun?{" "}
                    <Link
                        href="/register"
                        className="font-semibold text-amberaccent hover:text-amberhover"
                    >
                        Daftar sekarang
                    </Link>
                </p>
            }
        >
            {error && (
                <div
                    role="alert"
                    className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
                >
                    {error.message}
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                    <label
                        htmlFor="login-email"
                        className="mb-1.5 block text-xs font-semibold text-obsidian"
                    >
                        Alamat Email
                    </label>
                    <div className="relative">
                        <FiMail
                            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                            aria-hidden="true"
                        />
                        <input
                            id="login-email"
                            name="email"
                            type="email"
                            placeholder="nama@email.com"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (fieldErrors.email) {
                                    setFieldErrors((prev) => ({ ...prev, email: undefined }));
                                }
                            }}
                            disabled={loading}
                            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-alabaster pr-3.5 pl-10 text-sm text-obsidian outline-none transition-colors placeholder:text-slate-400 focus:border-obsidian focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                        />
                    </div>
                    {fieldErrors.email && (
                        <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.email}</p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="login-password"
                        className="mb-1.5 block text-xs font-semibold text-obsidian"
                    >
                        Kata Sandi
                    </label>
                    <div className="relative">
                        <FiLock
                            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                            aria-hidden="true"
                        />
                        <input
                            id="login-password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Masukkan kata sandi"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (fieldErrors.password) {
                                    setFieldErrors((prev) => ({ ...prev, password: undefined }));
                                }
                            }}
                            disabled={loading}
                            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-alabaster pr-11 pl-10 text-sm text-obsidian outline-none transition-colors placeholder:text-slate-400 focus:border-obsidian focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={
                                showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
                            }
                            className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-obsidian"
                        >
                            {showPassword ? (
                                <FiEyeOff className="h-4 w-4" aria-hidden="true" />
                            ) : (
                                <FiEye className="h-4 w-4" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                    {fieldErrors.password && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                            {fieldErrors.password}
                        </p>
                    )}
                </div>

                <div className="text-right">
                    <Link
                        href="/forgot-password"
                        className="text-xs font-semibold text-amberaccent hover:text-amberhover"
                    >
                        Lupa password?
                    </Link>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-obsidian py-3 font-display text-sm font-bold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Memproses..." : "Masuk ke Dashboard"}
                </button>
            </form>
        </AuthCard>
    );
}
