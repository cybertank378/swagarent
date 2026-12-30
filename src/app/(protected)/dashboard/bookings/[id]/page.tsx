// Files: src/app/(protected)/dashboard/bookings/[id]/page.tsx

import { redirect } from "next/navigation";

import DashboardBookingDetailPage from "@/sections/booking/pages/DashboardBookingDetailPage";
import { getServerAuthContext } from "@/security/AuthContext";

interface PageProps {
    params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export default async function Page({ params }: PageProps) {
    const user = await getServerAuthContext();
    if (!user) {
        redirect("/login?callbackUrl=/dashboard/bookings");
    }

    const { id } = await params;
    return <DashboardBookingDetailPage bookingId={id} isAdmin={user.role === "ADMIN"} />;
}
