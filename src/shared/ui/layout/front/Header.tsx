// Files: src/shared/ui/layout/front/Header.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiUser } from "react-icons/fi";

interface HeaderProps {
    scroll?: boolean;
    isMobileMenuOpen?: boolean;
    handleMobileMenuAction?: () => void;
}

const NAV_ITEMS = [
    { href: "/", label: "Beranda" },
    { href: "/vehicle", label: "Armada" },
    { href: "/destination", label: "Destinasi" },
    { href: "/contact", label: "Kontak" },
] as const;

function isActivePath(pathname: string, href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header(_props: HeaderProps) {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-obsidian/95 pt-[env(safe-area-inset-top)] text-white backdrop-blur-md">
            <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-16 lg:px-8">
                {/* Brand Logo (tetap memakai logo asli) */}
                <Link
                    href="/"
                    className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amberaccent"
                    aria-label="Swaga Rent Beranda"
                >
                    <Image
                        src="/assets/logo/logo.png"
                        alt="Swaga Rent"
                        width={120}
                        height={40}
                        className="h-8 w-auto object-contain md:h-9"
                        priority
                    />
                </Link>

                {/* Desktop Navigation (>= 768px) */}
                <nav
                    aria-label="Navigasi Utama"
                    className="hidden items-center gap-1 md:flex lg:gap-2"
                >
                    {NAV_ITEMS.map((item) => {
                        const active = isActivePath(pathname, item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amberaccent ${
                                    active
                                        ? "bg-white/10 text-white"
                                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Right Actions: Desktop CTA + Mobile Native App Account Pill */}
                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                    <Link
                        href="/login"
                        className="hidden min-h-[40px] items-center justify-center rounded-xl bg-amberaccent px-4 py-2 font-display text-xs font-bold text-white shadow-sm transition-colors hover:bg-amberhover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amberaccent md:inline-flex lg:text-sm"
                    >
                        Masuk / Daftar
                    </Link>

                    <Link
                        href="/login"
                        aria-label="Masuk ke Akun"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 text-xs font-semibold text-white transition-colors hover:bg-amberaccent active:scale-95 md:hidden"
                    >
                        <FiUser className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Masuk</span>
                    </Link>
                </div>
            </div>
        </header>
    );
}
