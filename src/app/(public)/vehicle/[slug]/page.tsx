// Files: src/app/(public)/vehicle/[slug]/page.tsx

import VehicleDetailPage from "@/sections/vehicle/pages/VehicleDetailPage";

/* =========================================================
 TYPES
========================================================= */

interface Props {
    params: Promise<{
        slug: string;
    }>;
}

/* =========================================================
 VEHICLE DETAIL PAGE
========================================================= */

export default async function Page({
                                       params,
                                   }: Props) {
    const {
        slug,
    } = await params;

    return (
        <VehicleDetailPage
            slug={slug}
        />
    );
}