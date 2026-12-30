//Files: src/app/(public)/destination/page.tsx
import { getDestinations } from "@/modules/destination/presentation/server/getDestinations";
import DestinationsPage from "@/sections/destination/pages/DestinationPages";

export const dynamic = "force-dynamic";

export default async function Page() {
    const packages = await getDestinations();
    return <DestinationsPage packages={packages} />;
}
