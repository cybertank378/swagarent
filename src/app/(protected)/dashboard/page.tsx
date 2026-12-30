// Files: src/app/(protected)/dashboard/page.tsx

import { redirect } from "next/navigation";

import { AdminDashboard } from "@/app/(protected)/dashboard/components/AdminDashboard";
import { CustomerDashboard } from "@/app/(protected)/dashboard/components/CustomerDashboard";
import { getServerAuthContext } from "@/security/AuthContext";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
    const user = await getServerAuthContext();

    if (!user) {
        redirect("/login?callbackUrl=/dashboard");
    }

    if (user.role === "ADMIN") {
        return <AdminDashboard />;
    }

    return <CustomerDashboard user={user} />;
}
