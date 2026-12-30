// Files: src/shared-ui/layout/AppSidebar.tsx

"use client";

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

import {
    RecursiveSidebarItem,
    type SidebarMenuItem,
} from "@/shared-ui/layout/sidebar/RecursiveSidebarItem";

interface AppSidebarProps {
    brandName: string;
    subtitle?: string;
    homeHref?: string;
    items: readonly SidebarMenuItem[];
    mobileOpen: boolean;
    collapsed?: boolean;
    onToggleCollapse?: () => void;
    onCloseMobile: () => void;
}

interface MenuGroup {
    label: string;
    items: SidebarMenuItem[];
}

function groupMenuItems(items: readonly SidebarMenuItem[]): MenuGroup[] {
    const groups: MenuGroup[] = [];
    for (const item of items) {
        const label = item.section ?? "";
        const last = groups[groups.length - 1];
        if (last && last.label === label) {
            last.items.push(item);
        } else {
            groups.push({ label, items: [item] });
        }
    }
    return groups;
}

export function AppSidebar({
    brandName,
    subtitle = "Dashboard",
    homeHref = "/dashboard",
    items,
    mobileOpen,
    collapsed = false,
    onToggleCollapse,
    onCloseMobile,
}: AppSidebarProps) {
    const pathname = usePathname();
    const groups = useMemo(() => groupMenuItems(items), [items]);

    const renderContent = (isCollapsed: boolean, isMobileDrawer: boolean) => (
        <div className="relative flex h-full flex-col bg-gradient-to-b from-[#0B1220] via-obsidian to-[#0B1220] text-slate-200">
            {/* Brand Header */}
            <div
                className={clsx(
                    "flex h-16 shrink-0 items-center border-b border-white/[0.07]",
                    isCollapsed ? "justify-center px-2" : "justify-between px-4"
                )}
            >
                <Link
                    href={homeHref}
                    onClick={onCloseMobile}
                    className={clsx(
                        "flex min-w-0 items-center gap-2.5",
                        isCollapsed && "justify-center"
                    )}
                    aria-label={brandName}
                >
                    <Image
                        src="/assets/logo/logo.png"
                        alt={brandName}
                        width={108}
                        height={36}
                        className={clsx(
                            "w-auto shrink-0 object-contain transition-all",
                            isCollapsed ? "h-6" : "h-8"
                        )}
                        priority
                    />
                    {!isCollapsed && (
                        <span className="truncate rounded-md border border-amberaccent/30 bg-amberaccent/10 px-2 py-0.5 text-[10px] font-bold tracking-wider text-amberaccent uppercase">
                            {subtitle}
                        </span>
                    )}
                </Link>

                {isMobileDrawer && (
                    <button
                        type="button"
                        onClick={onCloseMobile}
                        aria-label="Tutup navigasi"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                    >
                        <FiX size={17} aria-hidden="true" />
                    </button>
                )}
            </div>

            {/* Grouped Navigation */}
            <nav
                aria-label="Navigasi Utama"
                className="flex-1 space-y-5 overflow-y-auto px-3 py-4 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-800 [&::-webkit-scrollbar-track]:bg-transparent"
            >
                {groups.map((group, groupIndex) => (
                    <div key={group.label || group.items[0]?.id || "default"} className="space-y-1">
                        {group.label &&
                            (isCollapsed ? (
                                groupIndex > 0 && (
                                    <div
                                        aria-hidden="true"
                                        className="mx-3 mb-2 border-t border-white/[0.06]"
                                    />
                                )
                            ) : (
                                <p className="mb-1.5 px-3 text-[10px] font-bold tracking-[0.14em] text-slate-500 uppercase">
                                    {group.label}
                                </p>
                            ))}

                        {group.items.map((item) => (
                            <RecursiveSidebarItem
                                key={item.id}
                                item={item}
                                pathname={pathname}
                                collapsed={isCollapsed}
                                onNavigate={onCloseMobile}
                            />
                        ))}
                    </div>
                ))}
            </nav>

            {/* Footer Card */}
            <div className="shrink-0 border-t border-white/[0.07] p-3">
                {!isCollapsed && (
                    <div className="mb-2.5 flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2">
                        <span className="relative flex h-2 w-2 shrink-0">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        <span className="truncate text-[11px] font-medium text-slate-300">
                            Panel aktif & terenkripsi
                        </span>
                    </div>
                )}

                <Link
                    href="/"
                    title={isCollapsed ? "Lihat Website Publik" : undefined}
                    className={clsx(
                        "group flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] text-xs font-semibold text-slate-100 transition-all hover:border-amberaccent/60 hover:bg-amberaccent hover:text-white",
                        isCollapsed ? "px-0" : "px-3"
                    )}
                >
                    {!isCollapsed && <span>Lihat Website Publik</span>}
                    <FiArrowUpRight
                        className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                    />
                </Link>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop Fixed Sidebar Rail */}
            <aside
                className={clsx(
                    "hidden shrink-0 transition-[width] duration-200 ease-out lg:block",
                    collapsed ? "w-[78px]" : "w-[260px]"
                )}
            >
                <div
                    className={clsx(
                        "fixed inset-y-0 left-0 z-40 border-r border-white/[0.07] bg-obsidian transition-[width] duration-200 ease-out",
                        collapsed ? "w-[78px]" : "w-[260px]"
                    )}
                >
                    {renderContent(collapsed, false)}

                    {onToggleCollapse && (
                        <button
                            type="button"
                            onClick={onToggleCollapse}
                            aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
                            title={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
                            className="absolute top-[52px] -right-3 z-50 flex h-6 w-6 items-center justify-center rounded-full border border-slate-700 bg-obsidian text-slate-300 shadow-md transition-colors hover:border-amberaccent hover:bg-amberaccent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amberaccent"
                        >
                            {collapsed ? (
                                <FiChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                                <FiChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                        </button>
                    )}
                </div>
            </aside>

            {/* Mobile Drawer */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 flex lg:hidden">
                    <button
                        type="button"
                        aria-label="Tutup overlay navigasi"
                        onClick={onCloseMobile}
                        className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
                    />
                    <aside className="relative z-50 w-[272px] max-w-[84vw] border-r border-white/[0.08] bg-obsidian shadow-2xl">
                        {renderContent(false, true)}
                    </aside>
                </div>
            )}
        </>
    );
}
