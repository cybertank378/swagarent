//Files: src/shared/ui/layout/admin/AdminSidebar.tsx

"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useState } from "react";
import type { IconType } from "react-icons";
import { FiCalendar, FiHome, FiMapPin, FiMenu, FiSettings, FiTruck, FiX } from "react-icons/fi";

import { SITE_NAME } from "@/libs/seo/seo.config";
import Button from "@/shared-ui/components/Button";

interface NavItem {
    label: string;
    href: string;
    icon: IconType;
    exact?: boolean;
}

const ADMIN_NAV_ITEMS: readonly NavItem[] = [
    {
        label: "Ringkasan",
        href: "/admin",
        icon: FiHome,
        exact: true,
    },
    {
        label: "Armada Kendaraan",
        href: "/admin/vehicles",
        icon: FiTruck,
    },
    {
        label: "Destinasi",
        href: "/admin/destinations",
        icon: FiMapPin,
    },
    {
        label: "Booking",
        href: "/admin/bookings",
        icon: FiCalendar,
    },
    {
        label: "Pengaturan",
        href: "/admin/settings",
        icon: FiSettings,
    },
];

interface AdminShellProps {
    children: ReactNode;
}

export function AdminShell({ children }: AdminShellProps) {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    const isActive = (item: NavItem): boolean => {
        if (item.exact) {
            return pathname === item.href;
        }
        return pathname === item.href || pathname.startsWith(`${item.href}/`);
    };

    const renderNavContent = () => (
        <div className="flex h-full flex-col">
            <div className="flex h-16 items-center justify-between border-b border-gray-200 px-5">
                <Link href="/admin" onClick={() => setMobileOpen(false)} className="flex flex-col">
                    <span className="text-base font-bold tracking-tight text-gray-900">
                        {SITE_NAME}
                    </span>
                    <span className="text-xs font-medium text-indigo-600">Admin Panel</span>
                </Link>

                <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Tutup navigasi"
                    className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-700 lg:hidden"
                >
                    <FiX size={20} />
                </button>
            </div>

            <nav aria-label="Menu Admin" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
                {ADMIN_NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            aria-current={active ? "page" : undefined}
                            className={clsx(
                                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                                active
                                    ? "bg-indigo-50 text-indigo-700"
                                    : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                            )}
                        >
                            <Icon
                                size={18}
                                className={clsx(
                                    "shrink-0",
                                    active ? "text-indigo-600" : "text-gray-500"
                                )}
                            />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t border-gray-200 p-4">
                <Link href="/" className="block">
                    <Button variant="outline" color="secondary" size="sm" fullWidth>
                        Lihat Website
                    </Button>
                </Link>
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-slate-50 text-gray-900">
            {/* Desktop Sidebar */}
            <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white lg:block">
                <div className="sticky top-0 h-screen">{renderNavContent()}</div>
            </aside>

            {/* Mobile Drawer Overlay */}
            {mobileOpen && (
                <div className="fixed inset-0 z-40 flex lg:hidden">
                    <button
                        type="button"
                        aria-label="Tutup overlay navigasi"
                        onClick={() => setMobileOpen(false)}
                        className="fixed inset-0 bg-black/40"
                    />
                    <aside className="relative z-50 w-64 max-w-[80vw] border-r border-gray-200 bg-white shadow-xl">
                        {renderNavContent()}
                    </aside>
                </div>
            )}

            {/* Main Content */}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Buka navigasi"
                            className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 lg:hidden"
                        >
                            <FiMenu size={18} />
                        </button>
                        <span className="text-sm font-semibold text-gray-800">
                            Dashboard Administrator
                        </span>
                    </div>

                    <Link
                        href="/"
                        className="text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700"
                    >
                        Ke Beranda
                    </Link>
                </header>

                <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
            </div>
        </div>
    );
}
