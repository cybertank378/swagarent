// Files: src/shared-ui/layout/AppLayout.tsx

"use client";

import { type ReactNode, useState } from "react";

import type { AppRole } from "@/security/rbacConfig";
import { AppSidebar } from "@/shared-ui/layout/AppSidebar";
import { AppTopbar } from "@/shared-ui/layout/AppTopbar";
import type { SidebarMenuItem } from "@/shared-ui/layout/sidebar/RecursiveSidebarItem";

interface AppLayoutProps {
    brandName: string;
    sidebarSubtitle?: string;
    topbarTitle: string;
    role?: AppRole;
    userEmail?: string;
    userName?: string;
    homeHref?: string;
    menuItems: readonly SidebarMenuItem[];
    topbarRightSlot?: ReactNode;
    children: ReactNode;
}

export function AppLayout({
    brandName,
    sidebarSubtitle,
    topbarTitle,
    role,
    userEmail,
    userName,
    homeHref,
    menuItems,
    topbarRightSlot,
    children,
}: AppLayoutProps) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="flex min-h-screen overflow-x-clip bg-alabaster text-obsidian">
            <AppSidebar
                brandName={brandName}
                subtitle={sidebarSubtitle}
                homeHref={homeHref}
                items={menuItems}
                mobileOpen={mobileOpen}
                collapsed={collapsed}
                onToggleCollapse={() => setCollapsed((prev) => !prev)}
                onCloseMobile={() => setMobileOpen(false)}
            />

            <div className="flex min-w-0 flex-1 flex-col">
                <AppTopbar
                    title={topbarTitle}
                    role={role}
                    userEmail={userEmail}
                    userName={userName}
                    onOpenMobileMenu={() => setMobileOpen(true)}
                    rightSlot={topbarRightSlot}
                />

                <main className="w-full flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
            </div>
        </div>
    );
}
