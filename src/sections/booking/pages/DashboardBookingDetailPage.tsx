// Files: src/sections/booking/pages/DashboardBookingDetailPage.tsx

import { BookingDetailView } from "@/sections/booking/organisms/BookingDetailView";

interface DashboardBookingDetailPageProps {
    bookingId: string;
    isAdmin: boolean;
}

export default function DashboardBookingDetailPage({
    bookingId,
    isAdmin,
}: DashboardBookingDetailPageProps) {
    return <BookingDetailView bookingId={bookingId} isAdmin={isAdmin} />;
}
