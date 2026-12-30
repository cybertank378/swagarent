// Files: src/sections/auth/organisms/AuthCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { FiCheck } from "react-icons/fi";

interface AuthCardProps {
    title: string;
    subtitle: string;
    children: ReactNode;
    footer?: ReactNode;
}

export function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
    const pathname = usePathname();
    const isLogin = pathname === "/login";
    const isRegister = pathname === "/register";
    const showTabs = isLogin || isRegister;

    return (
        <section className="grid min-h-[calc(100vh-4rem)] grid-cols-1 bg-alabaster lg:grid-cols-12">
            {/* Left: Dark Editorial Brand Panel */}
            <div className="relative hidden flex-col justify-between overflow-hidden bg-obsidian p-12 text-white lg:col-span-6 lg:flex lg:p-16">
                <Image
                    src="/assets/images/background/bg-car-hero2.webp"
                    alt="Armada Swaga Rent"
                    fill
                    sizes="50vw"
                    className="object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/85 to-obsidian/70" />

                <div className="relative z-10 max-w-md space-y-5 my-auto">
                    <span className="inline-block rounded-md bg-amberaccent/20 border border-amberaccent/40 px-3 py-1 text-xs font-bold tracking-wider text-amberaccent uppercase">
                        Portal Pelanggan &amp; Admin
                    </span>
                    <h2 className="font-display text-4xl leading-[1.15] font-extrabold text-white">
                        Satu akun untuk kelola seluruh perjalanan Anda.
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-300">
                        Unggah dokumen verifikasi (KTP/SIM) secara aman, pantau status reservasi
                        real-time, dan unduh invoice perjalanan langsung dari dashboard.
                    </p>
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-700/80 pt-6 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                        <FiCheck className="h-3.5 w-3.5 text-amberaccent" aria-hidden="true" />
                        Enkripsi Sesi HttpOnly
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <FiCheck className="h-3.5 w-3.5 text-amberaccent" aria-hidden="true" />
                        Penyimpanan Privat R2
                    </span>
                </div>
            </div>

            {/* Right: Clean Alabaster Auth Form Panel */}
            <div className="flex items-center justify-center bg-alabaster px-4 py-10 sm:px-8 lg:col-span-6 lg:p-12">
                <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    {showTabs && (
                        <div className="mb-7 flex rounded-xl border border-slate-200 bg-alabaster p-1">
                            <Link
                                href="/login"
                                className={`flex min-h-[42px] flex-1 items-center justify-center rounded-lg py-2.5 text-xs transition-all ${
                                    isLogin
                                        ? "bg-white font-bold text-obsidian shadow-sm"
                                        : "font-semibold text-slate-500 hover:text-obsidian"
                                }`}
                            >
                                Masuk
                            </Link>
                            <Link
                                href="/register"
                                className={`flex min-h-[42px] flex-1 items-center justify-center rounded-lg py-2.5 text-xs transition-all ${
                                    isRegister
                                        ? "bg-white font-bold text-obsidian shadow-sm"
                                        : "font-semibold text-slate-500 hover:text-obsidian"
                                }`}
                            >
                                Daftar Akun
                            </Link>
                        </div>
                    )}

                    <div className="mb-6">
                        <h1 className="font-display text-2xl font-bold text-obsidian">{title}</h1>
                        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
                    </div>

                    {children}

                    {footer && (
                        <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
                            {footer}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
