// Files: src/shared-ui/layout/AppTopbar.tsx

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type FormEvent, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import {
    FiActivity,
    FiBell,
    FiCalendar,
    FiExternalLink,
    FiHome,
    FiLogOut,
    FiMenu,
    FiSearch,
    FiSettings,
    FiUser,
} from "react-icons/fi";

import { useAuthApi } from "@/modules/auth/presentation/hooks/useAuthApi";
import type { AppRole } from "@/security/rbacConfig";

interface AppTopbarProps {
    title: string;
    role?: AppRole;
    userEmail?: string;
    userName?: string;
    onOpenMobileMenu: () => void;
    rightSlot?: ReactNode;
}

interface PageHeaderMeta {
    title: string;
    subtitle: string;
}

function resolvePageHeader(
    pathname: string,
    fallbackTitle: string,
    isAdmin: boolean
): PageHeaderMeta {
    if (pathname.startsWith("/dashboard/vehicles")) {
        return {
            title: "Manajemen Armada Kendaraan",
            subtitle: "Kelola unit, harga sewa, galeri foto, FAQ, serta syarat dan ketentuan",
        };
    }
    if (pathname.startsWith("/dashboard/heroes")) {
        return {
            title: "Manajemen Hero Carousel",
            subtitle: "Atur slide utama dan tombol CTA pada halaman beranda publik",
        };
    }
    if (pathname.startsWith("/dashboard/destinations")) {
        return {
            title: "Manajemen Destinasi Wisata",
            subtitle: "Kelola paket destinasi populer dan informasi wisata Swagarent",
        };
    }
    if (pathname.startsWith("/dashboard/bookings")) {
        return {
            title: isAdmin ? "Manajemen Booking & Pembayaran" : "Riwayat Booking Saya",
            subtitle: isAdmin
                ? "Pantau reservasi masuk, verifikasi pembayaran, dan status sewa"
                : "Pantau status reservasi dan detail perjalanan Anda",
        };
    }
    if (pathname.startsWith("/dashboard/users")) {
        return {
            title: "Manajemen Akun Pengguna",
            subtitle: "Kelola akun administrator, pelanggan, dan status verifikasi",
        };
    }
    if (pathname.startsWith("/dashboard/roles")) {
        return {
            title: "Manajemen Role & Permission",
            subtitle: "Atur peran pengguna dan hak akses granular berbasis RBAC",
        };
    }
    if (pathname.startsWith("/dashboard/menus")) {
        return {
            title: "Manajemen Menu Navigasi",
            subtitle: "Kelola struktur, urutan, dan relasi permission menu aplikasi",
        };
    }
    if (pathname.startsWith("/dashboard/audit-logs")) {
        return {
            title: "Log Audit & Aktivitas",
            subtitle: "Pemantauan seluruh mutasi penting dan keamanan sistem secara kronologis",
        };
    }
    if (pathname.startsWith("/dashboard/settings")) {
        return {
            title: "Pengaturan Situs & Perusahaan",
            subtitle: "Kelola nama brand, nomor WhatsApp, alamat, dan jam operasional",
        };
    }
    if (pathname.startsWith("/dashboard/profile")) {
        return {
            title: "Profil & Dokumen Verifikasi",
            subtitle: "Kelola identitas penyewa dan dokumen KTP/SIM secara aman",
        };
    }

    return {
        title: isAdmin ? "Ringkasan Operasional & Armada" : fallbackTitle,
        subtitle: isAdmin
            ? "Pemantauan armada aktif, booking masuk, destinasi, dan konten situs Swagarent"
            : "Kelola reservasi kendaraan dan status verifikasi akun Anda",
    };
}

function getInitials(name?: string, email?: string): string {
    const source = (name?.trim() || email?.split("@")[0] || "SG").trim();
    const parts = source.split(/[\s._-]+/).filter(Boolean);
    if (parts.length >= 2) {
        return `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase();
    }
    return source.slice(0, 2).toUpperCase();
}

export function AppTopbar({
    title,
    role = "CUSTOMER",
    userEmail,
    userName,
    onOpenMobileMenu,
    rightSlot,
}: AppTopbarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const { logout } = useAuthApi();

    const isAdmin = role === "ADMIN";
    const headerMeta = useMemo(
        () => resolvePageHeader(pathname, title, isAdmin),
        [pathname, title, isAdmin]
    );
    const initials = useMemo(() => getInitials(userName, userEmail), [userName, userEmail]);

    const [searchValue, setSearchValue] = useState("");
    const [profileOpen, setProfileOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const profileRef = useRef<HTMLDivElement>(null);
    const notifRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!profileOpen && !notifOpen) return;

        const handleOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            if (profileRef.current && !profileRef.current.contains(target)) {
                setProfileOpen(false);
            }
            if (notifRef.current && !notifRef.current.contains(target)) {
                setNotifOpen(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setProfileOpen(false);
                setNotifOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [profileOpen, notifOpen]);

    const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const query = searchValue.trim();
        if (isAdmin) {
            router.push(
                query
                    ? `/dashboard/vehicles?search=${encodeURIComponent(query)}`
                    : "/dashboard/vehicles"
            );
        } else {
            router.push("/dashboard/bookings");
        }
    };

    const handleLogout = async () => {
        if (loggingOut) return;
        setLoggingOut(true);
        try {
            await logout({});
            router.push("/login");
            router.refresh();
        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8 print:hidden">
            <div className="flex min-w-0 items-center justify-between gap-3 md:gap-4">
                {/* LEFT: MOBILE MENU + DYNAMIC TITLE & SUBTITLE */}
                <div className="flex min-w-0 items-center gap-3">
                    <button
                        type="button"
                        onClick={onOpenMobileMenu}
                        aria-label="Buka navigasi"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-alabaster text-obsidian transition-colors hover:bg-slate-200/70 lg:hidden"
                    >
                        <FiMenu size={18} aria-hidden="true" />
                    </button>

                    <div className="min-w-0">
                        <h1 className="truncate font-display text-base font-extrabold tracking-tight text-obsidian sm:text-lg">
                            {headerMeta.title}
                        </h1>
                        <p className="hidden truncate text-xs font-medium text-slate-500 sm:block">
                            {headerMeta.subtitle}
                        </p>
                    </div>
                </div>

                {/* RIGHT: SEARCH, BELL, AVATAR */}
                <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                    {rightSlot}

                    <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
                        <FiSearch
                            size={15}
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
                        />
                        <input
                            type="search"
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            placeholder={
                                isAdmin ? "Cari armada atau konten..." : "Cari riwayat booking..."
                            }
                            aria-label="Pencarian cepat dashboard"
                            className="h-10 w-52 rounded-full border border-slate-200 bg-white pr-4 pl-9 text-xs font-medium text-obsidian transition-all outline-none placeholder:text-slate-400 focus:w-64 focus:border-amberaccent focus:ring-2 focus:ring-amberaccent/15 xl:w-64 xl:focus:w-72"
                        />
                    </form>

                    {/* NOTIFICATION BELL */}
                    <div className="relative shrink-0" ref={notifRef}>
                        <button
                            type="button"
                            onClick={() => {
                                setNotifOpen((prev) => !prev);
                                setProfileOpen(false);
                            }}
                            aria-label="Notifikasi dan aktivitas terbaru"
                            aria-expanded={notifOpen}
                            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:bg-alabaster hover:text-obsidian"
                        >
                            <FiBell size={17} aria-hidden="true" />
                            <span
                                aria-hidden="true"
                                className="absolute top-2 right-2 h-2 w-2 rounded-full bg-amberaccent ring-2 ring-white"
                            />
                        </button>

                        {notifOpen && (
                            <div className="absolute right-0 mt-2.5 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                                <div className="border-b border-slate-100 px-4 py-3">
                                    <p className="text-xs font-bold text-obsidian">
                                        Pintasan Aktivitas
                                    </p>
                                    <p className="text-[11px] text-slate-500">
                                        Pantau pembaruan terbaru sistem
                                    </p>
                                </div>
                                <div className="space-y-1 p-2">
                                    <Link
                                        href="/dashboard/bookings"
                                        onClick={() => setNotifOpen(false)}
                                        className="flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-xs transition-colors hover:bg-alabaster"
                                    >
                                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amberaccent/15 text-amberaccent">
                                            <FiCalendar size={14} aria-hidden="true" />
                                        </span>
                                        <span>
                                            <span className="block font-semibold text-obsidian">
                                                {isAdmin ? "Cek Booking Masuk" : "Status Booking"}
                                            </span>
                                            <span className="text-[11px] text-slate-500">
                                                Lihat daftar reservasi terbaru
                                            </span>
                                        </span>
                                    </Link>
                                    {isAdmin && (
                                        <Link
                                            href="/dashboard/audit-logs"
                                            onClick={() => setNotifOpen(false)}
                                            className="flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-xs transition-colors hover:bg-alabaster"
                                        >
                                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-obsidian">
                                                <FiActivity size={14} aria-hidden="true" />
                                            </span>
                                            <span>
                                                <span className="block font-semibold text-obsidian">
                                                    Log Audit Keamanan
                                                </span>
                                                <span className="text-[11px] text-slate-500">
                                                    Riwayat perubahan data admin
                                                </span>
                                            </span>
                                        </Link>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* AVATAR DROPDOWN */}
                    <div className="relative shrink-0" ref={profileRef}>
                        <button
                            type="button"
                            onClick={() => {
                                setProfileOpen((prev) => !prev);
                                setNotifOpen(false);
                            }}
                            aria-label="Menu Profil Pengguna"
                            aria-expanded={profileOpen}
                            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-obsidian font-display text-xs font-extrabold text-white shadow-xs ring-2 ring-transparent transition-all hover:bg-slate-800 hover:ring-amberaccent/40 active:scale-95"
                        >
                            {initials}
                            <span
                                aria-hidden="true"
                                className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500"
                            />
                        </button>

                        {profileOpen && (
                            <div className="absolute right-0 mt-2.5 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                                <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
                                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-obsidian font-display text-xs font-extrabold text-white">
                                        {initials}
                                        <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="truncate text-xs font-bold text-obsidian">
                                            {userName || (isAdmin ? "Administrator" : "Pelanggan")}
                                        </p>
                                        {userEmail && (
                                            <p className="truncate text-[11px] font-medium text-slate-500">
                                                {userEmail}
                                            </p>
                                        )}
                                        <span className="mt-1 inline-flex rounded-md bg-amberaccent/15 px-1.5 py-0.5 text-[10px] font-bold text-amberaccent">
                                            {role}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-0.5 p-1.5">
                                    <Link
                                        href="/dashboard"
                                        onClick={() => setProfileOpen(false)}
                                        className="flex min-h-[38px] items-center gap-2.5 rounded-xl px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-alabaster hover:text-obsidian"
                                    >
                                        <FiHome size={15} aria-hidden="true" />
                                        Ringkasan Dashboard
                                    </Link>
                                    <Link
                                        href={
                                            isAdmin ? "/dashboard/settings" : "/dashboard/profile"
                                        }
                                        onClick={() => setProfileOpen(false)}
                                        className="flex min-h-[38px] items-center gap-2.5 rounded-xl px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-alabaster hover:text-obsidian"
                                    >
                                        {isAdmin ? (
                                            <FiSettings size={15} aria-hidden="true" />
                                        ) : (
                                            <FiUser size={15} aria-hidden="true" />
                                        )}
                                        {isAdmin ? "Pengaturan Situs" : "Profil & Dokumen"}
                                    </Link>
                                    <Link
                                        href="/"
                                        onClick={() => setProfileOpen(false)}
                                        className="flex min-h-[38px] items-center gap-2.5 rounded-xl px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-alabaster hover:text-obsidian"
                                    >
                                        <FiExternalLink size={15} aria-hidden="true" />
                                        Website Publik
                                    </Link>
                                </div>

                                <div className="border-t border-slate-100 p-2.5">
                                    <button
                                        type="button"
                                        disabled={loggingOut}
                                        onClick={() => void handleLogout()}
                                        className="flex min-h-[38px] w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-3 text-xs font-bold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
                                    >
                                        <FiLogOut size={14} aria-hidden="true" />
                                        {loggingOut ? "Keluar..." : "Keluar"}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
