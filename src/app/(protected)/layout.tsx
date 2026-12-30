// Files: src/app/(protected)/layout.tsx

import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { ProtectedShell } from "@/app/(protected)/dashboard/components/ProtectedShell";
import { SITE_NAME } from "@/libs/seo/seo.config";
import { getServerAuthContext } from "@/security/AuthContext";

interface ProtectedLayoutProps {
    children: ReactNode;
}

export const dynamic = "force-dynamic";

export default async function ProtectedLayout({ children }: ProtectedLayoutProps) {
    const user = await getServerAuthContext();

    if (!user) {
        redirect("/login?callbackUrl=/dashboard");
    }

    return (
        <ProtectedShell brandName={SITE_NAME} role={user.role} userEmail={user.email}>
            {children}
        </ProtectedShell>
    );
}
