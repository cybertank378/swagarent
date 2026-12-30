// Files: src/app/too-many-requests/page.tsx

import type { Metadata } from "next";

import RateLimitSection from "@/sections/error/pages/RateLimitSection";

export const metadata: Metadata = {
    title: "429 - Terlalu Banyak Permintaan | Swaga Rent",
};

export default function TooManyRequestsPage() {
    return <RateLimitSection initialSeconds={60} />;
}
