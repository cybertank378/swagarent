// Files: src/shared/ui/layout/front/FloatingMobileNav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiHome, FiMapPin, FiMessageCircle, FiPhone, FiTruck, FiUser } from "react-icons/fi";

interface FloatingMobileNavProps {
    whatsappNumber?: string;
}

const NAV_ITEMS = [
    { href: "/", label: "Beranda", icon: FiHome },
    { href: "/vehicle", label: "Armada", icon: FiTruck },
    { href: "/destination", label: "Destinasi", icon: FiMapPin },
    { href: "/contact", label: "Kontak", icon: FiPhone },
    { href: "/login", label: "Akun", icon: FiUser },
] as const;

function isActivePath(pathname: string, href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
}

export default function FloatingMobileNav({ whatsappNumber }: FloatingMobileNavProps) {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentY = window.scrollY;
            const delta = currentY - lastScrollY.current;

            if (currentY < 60) {
                setCollapsed(false);
            } else if (delta > 8) {
                setCollapsed(true);
            } else if (delta < -8) {
                setCollapsed(false);
            }

            lastScrollY.current = currentY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const waDigits = (whatsappNumber ?? "").replace(/\D/g, "");
    const waHref = waDigits
        ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
              "Halo Admin Swaga Rent, saya ingin bertanya mengenai layanan sewa kendaraan."
          )}`
        : "/contact";

    const activeItem = NAV_ITEMS.find((item) => isActivePath(pathname, item.href)) ?? NAV_ITEMS[0];
    const ActiveIcon = activeItem.icon;

    return (
        <div className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between gap-2.5 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden print:hidden">
            {/* Floating Glass Pill — menyusut menjadi 1 ikon saat scroll turun */}
            {collapsed ? (
                <button
                    type="button"
                    onClick={() => setCollapsed(false)}
                    aria-label="Perluas menu navigasi"
                    className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full border border-white/75 bg-white/85 text-obsidian shadow-[0_10px_32px_rgba(15,23,42,0.2)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-out active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amberaccent"
                >
                    <ActiveIcon
                        className="h-[21px] w-[21px]"
                        strokeWidth={2.3}
                        aria-hidden="true"
                    />
                </button>
            ) : (
                <nav
                    aria-label="Navigasi Utama Mobile"
                    className="flex flex-1 max-w-[330px] items-center justify-between rounded-full border border-white/70 bg-white/80 p-1.5 shadow-[0_10px_32px_rgba(15,23,42,0.18)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-out"
                >
                    {NAV_ITEMS.map((item) => {
                        const active = isActivePath(pathname, item.href);
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-label={item.label}
                                aria-current={active ? "page" : undefined}
                                className={`relative flex h-11 flex-1 flex-col items-center justify-center rounded-full transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amberaccent ${
                                    active
                                        ? "bg-obsidian/10 text-obsidian shadow-[inset_0_0_0_1px_rgba(15,23,42,0.08)]"
                                        : "text-slate-600 hover:bg-slate-900/5 hover:text-obsidian"
                                }`}
                            >
                                <Icon
                                    className={`h-[19px] w-[19px] transition-transform ${
                                        active ? "scale-105 text-obsidian" : ""
                                    }`}
                                    strokeWidth={active ? 2.4 : 1.9}
                                    aria-hidden="true"
                                />
                                <span
                                    className={`mt-0.5 text-[9px] leading-none font-semibold tracking-tight ${
                                        active ? "text-obsidian" : "text-slate-500"
                                    }`}
                                >
                                    {item.label}
                                </span>
                            </Link>
                        );
                    })}
                </nav>
            )}

            {/* Detached Circular Quick Action FAB (WhatsApp) — selalu terlihat */}
            <a
                href={waHref}
                target={waDigits ? "_blank" : undefined}
                rel={waDigits ? "noopener noreferrer" : undefined}
                aria-label="Chat WhatsApp Swaga Rent"
                className="ml-auto flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full border border-white/70 bg-obsidian text-white shadow-[0_10px_28px_rgba(15,23,42,0.28)] backdrop-blur-xl transition-all duration-200 hover:bg-amberaccent active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amberaccent"
            >
                <FiMessageCircle className="h-[22px] w-[22px]" aria-hidden="true" />
            </a>
        </div>
    );
}
