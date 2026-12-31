//File: src/shared-ui/components/MobileMenu.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

interface MobileMenuProps {
    isOpen: boolean;
    onCloseAction: () => void;
}

const MOBILE_NAV_ITEMS = [
    { href: "/", label: "Beranda" },
    { href: "/vehicle", label: "Armada" },
    { href: "/destination", label: "Destinasi" },
    { href: "/contact", label: "Kontak" },
] as const;

function isActivePath(pathname: string, href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
}

export default function MobileMenu({ isOpen, onCloseAction }: MobileMenuProps) {
    const pathname = usePathname();

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onCloseAction();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onCloseAction]);

    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed inset-x-0 top-16 z-40 md:hidden">
            <button
                type="button"
                aria-label="Tutup menu navigasi"
                className="fixed inset-0 top-16 h-full w-full bg-slate-950/50 backdrop-blur-xs"
                onClick={onCloseAction}
            />
            <nav
                aria-label="Navigasi mobile"
                className="relative z-10 space-y-2 border-t border-slate-800 bg-obsidian px-4 py-4 shadow-xl"
            >
                {MOBILE_NAV_ITEMS.map((item) => {
                    const active = isActivePath(pathname, item.href);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={onCloseAction}
                            aria-current={active ? "page" : undefined}
                            className={`flex min-h-[44px] w-full items-center rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                                active
                                    ? "bg-white/10 text-white"
                                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                            }`}
                        >
                            {item.label}
                        </Link>
                    );
                })}
                <div className="border-t border-slate-800 pt-2">
                    <Link
                        href="/login"
                        onClick={onCloseAction}
                        className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-amberaccent py-3 font-display text-sm font-bold text-white transition-colors hover:bg-amberhover"
                    >
                        Masuk / Daftar
                    </Link>
                </div>
            </nav>
        </div>
    );
}
