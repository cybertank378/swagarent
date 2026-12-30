// Files: src/sections/auth/organisms/RegisterFormView.tsx

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import toast from "react-hot-toast";
import { FiEye, FiEyeOff, FiLock, FiMail, FiUser } from "react-icons/fi";

import { RegisterSchema } from "@/modules/auth/infrastructure/validators/AuthValidator";
import { useAuthApi } from "@/modules/auth/presentation/hooks/useAuthApi";
import { AuthCard } from "@/sections/auth/organisms/AuthCard";
import { CustomToast } from "@/shared-ui/components/CustomToast";

interface RegisterFieldErrors {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
}

export function RegisterFormView() {
    const router = useRouter();
    const { register, loading, error, clearError } = useAuthApi();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({});

    const clearFieldError = (field: keyof RegisterFieldErrors) => {
        if (fieldErrors[field]) {
            setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        clearError();

        const parsed = RegisterSchema.safeParse({ name, email, password, confirmPassword });

        if (!parsed.success) {
            const nextErrors: RegisterFieldErrors = {};
            for (const issue of parsed.error.issues) {
                const field = issue.path[0];
                if (field === "name" && !nextErrors.name) nextErrors.name = issue.message;
                if (field === "email" && !nextErrors.email) nextErrors.email = issue.message;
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
            await register(parsed.data);
            toast.custom(() => (
                <CustomToast message="Registrasi berhasil. Silakan login." type="success" />
            ));
            router.push("/login");
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Registrasi gagal";
            toast.custom(() => <CustomToast message={message} type="error" />);
        }
    };

    return (
        <AuthCard
            title="Buat Akun Baru"
            subtitle="Daftar untuk memesan armada dengan lebih cepat dan mudah"
            footer={
                <p>
                    Sudah punya akun?{" "}
                    <Link
                        href="/login"
                        className="font-semibold text-amberaccent hover:text-amberhover"
                    >
                        Masuk di sini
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
                        htmlFor="register-name"
                        className="mb-1.5 block text-xs font-semibold text-obsidian"
                    >
                        Nama Lengkap
                    </label>
                    <div className="relative">
                        <FiUser
                            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                            aria-hidden="true"
                        />
                        <input
                            id="register-name"
                            name="name"
                            type="text"
                            placeholder="Nama lengkap Anda"
                            autoComplete="name"
                            maxLength={100}
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value);
                                clearFieldError("name");
                            }}
                            disabled={loading}
                            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-alabaster pr-3.5 pl-10 text-sm text-obsidian outline-none transition-colors placeholder:text-slate-400 focus:border-obsidian focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                        />
                    </div>
                    {fieldErrors.name && (
                        <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.name}</p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="register-email"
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
                            id="register-email"
                            name="email"
                            type="email"
                            placeholder="nama@email.com"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                clearFieldError("email");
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
                        htmlFor="register-password"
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
                            id="register-password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Minimal 6 karakter"
                            autoComplete="new-password"
                            maxLength={100}
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                clearFieldError("password");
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

                <div>
                    <label
                        htmlFor="register-confirm-password"
                        className="mb-1.5 block text-xs font-semibold text-obsidian"
                    >
                        Konfirmasi Kata Sandi
                    </label>
                    <div className="relative">
                        <FiLock
                            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                            aria-hidden="true"
                        />
                        <input
                            id="register-confirm-password"
                            name="confirmPassword"
                            type={showPassword ? "text" : "password"}
                            placeholder="Ulangi kata sandi"
                            autoComplete="new-password"
                            maxLength={100}
                            value={confirmPassword}
                            onChange={(e) => {
                                setConfirmPassword(e.target.value);
                                clearFieldError("confirmPassword");
                            }}
                            disabled={loading}
                            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-alabaster pr-3.5 pl-10 text-sm text-obsidian outline-none transition-colors placeholder:text-slate-400 focus:border-obsidian focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                        />
                    </div>
                    {fieldErrors.confirmPassword && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                            {fieldErrors.confirmPassword}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-obsidian py-3 font-display text-sm font-bold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Memproses..." : "Buat Akun Baru"}
                </button>
            </form>
        </AuthCard>
    );
}
