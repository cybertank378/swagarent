// Files: src/app/(protected)/dashboard/components/ProtectedShell.tsx

"use client";

import type { ReactNode } from "react";

import type { AppRole } from "@/security/rbacConfig";
import { getSidebarMenu } from "@/security/sidebar/getSidebarMenu";
import { AppLayout } from "@/shared-ui/layout/AppLayout";

interface ProtectedShellProps {
    brandName: string;
    role: AppRole;
    userEmail: string;
    children: ReactNode;
}

export function ProtectedShell({ brandName, role, userEmail, children }: ProtectedShellProps) {
    const menuItems = getSidebarMenu(role);
    const isAdmin = role === "ADMIN";

    return (
        <AppLayout
            brandName={brandName}
            sidebarSubtitle={isAdmin ? "Admin Panel" : "Customer Portal"}
            topbarTitle={isAdmin ? "Dashboard Administrator" : "Dashboard Penyewa"}
            role={role}
            userEmail={userEmail}
            homeHref="/dashboard"
            menuItems={menuItems}
        >
            {children}
        </AppLayout>
    );
}
