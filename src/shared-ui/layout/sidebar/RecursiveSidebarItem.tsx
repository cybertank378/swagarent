// Files: src/shared-ui/layout/sidebar/RecursiveSidebarItem.tsx

"use client";

import clsx from "clsx";
import Link from "next/link";
import { useState } from "react";
import type { IconType } from "react-icons";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";

export interface SidebarMenuItem {
    id: string;
    label: string;
    href?: string;
    icon?: IconType;
    exact?: boolean;
    section?: string;
    children?: readonly SidebarMenuItem[];
}

interface RecursiveSidebarItemProps {
    item: SidebarMenuItem;
    pathname: string;
    depth?: number;
    collapsed?: boolean;
    onNavigate?: () => void;
}

function isItemActive(item: SidebarMenuItem, pathname: string): boolean {
    if (item.href) {
        if (item.exact) {
            return pathname === item.href;
        }
        if (pathname === item.href || pathname.startsWith(`${item.href}/`)) {
            return true;
        }
    }

    if (item.children?.length) {
        return item.children.some((child) => isItemActive(child, pathname));
    }

    return false;
}

export function RecursiveSidebarItem({
    item,
    pathname,
    depth = 0,
    collapsed = false,
    onNavigate,
}: RecursiveSidebarItemProps) {
    const hasChildren = Boolean(item.children && item.children.length > 0);
    const active = isItemActive(item, pathname);
    const [expanded, setExpanded] = useState(active);
    const Icon = item.icon;

    const paddingLeft = collapsed
        ? "px-0 justify-center"
        : depth === 0
          ? "pl-3"
          : depth === 1
            ? "pl-9"
            : "pl-12";

    if (hasChildren) {
        return (
            <div>
                <button
                    type="button"
                    onClick={() => setExpanded((prev) => !prev)}
                    aria-expanded={expanded}
                    title={collapsed ? item.label : undefined}
                    className={clsx(
                        "group relative flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl pr-3 py-2 text-[13px] font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amberaccent",
                        paddingLeft,
                        active
                            ? "bg-amberaccent/12 text-white"
                            : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"
                    )}
                >
                    <span
                        className={clsx(
                            "flex min-w-0 items-center gap-3",
                            collapsed && "justify-center"
                        )}
                    >
                        {Icon && (
                            <span
                                className={clsx(
                                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors",
                                    active
                                        ? "bg-amberaccent/20 text-amberaccent"
                                        : "text-slate-500 group-hover:text-slate-200"
                                )}
                            >
                                <Icon size={16} aria-hidden="true" />
                            </span>
                        )}
                        {!collapsed && <span className="truncate">{item.label}</span>}
                    </span>
                    {!collapsed && (
                        <span className="text-slate-500 transition-colors group-hover:text-slate-300">
                            {expanded ? (
                                <FiChevronDown size={14} aria-hidden="true" />
                            ) : (
                                <FiChevronRight size={14} aria-hidden="true" />
                            )}
                        </span>
                    )}
                </button>

                {!collapsed && expanded && item.children && (
                    <div className="mt-1 space-y-0.5 border-l border-slate-800/80 pl-2 ml-6">
                        {item.children.map((child) => (
                            <RecursiveSidebarItem
                                key={child.id}
                                item={child}
                                pathname={pathname}
                                depth={depth + 1}
                                onNavigate={onNavigate}
                            />
                        ))}
                    </div>
                )}
            </div>
        );
    }

    if (!item.href) {
        return null;
    }

    return (
        <Link
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            title={collapsed ? item.label : undefined}
            className={clsx(
                "group relative flex min-h-[40px] items-center gap-3 rounded-xl pr-3 py-2 text-[13px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amberaccent",
                paddingLeft,
                active
                    ? "bg-gradient-to-r from-amberaccent/20 via-amberaccent/10 to-transparent font-semibold text-white ring-1 ring-amberaccent/25 ring-inset"
                    : "font-medium text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"
            )}
        >
            {active && !collapsed && (
                <span
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 left-0 w-[3px] rounded-r-full bg-amberaccent"
                />
            )}
            {Icon && (
                <span
                    className={clsx(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors",
                        active
                            ? "bg-amberaccent/25 text-amberaccent shadow-[0_0_12px_-2px_rgba(217,119,6,0.45)]"
                            : "text-slate-500 group-hover:bg-white/[0.04] group-hover:text-slate-200"
                    )}
                >
                    <Icon size={16} aria-hidden="true" />
                </span>
            )}
            {!collapsed && <span className="truncate">{item.label}</span>}
        </Link>
    );
}
