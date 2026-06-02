import DestinationBanner from "@/sections/destination/organisms/DestinationBanner";
import DestinationList from "@/sections/destination/organisms/DestinationList";

export default function DestinationsPage() {
    return (
        <main className="bg-white py-8">
            <DestinationBanner />
            <DestinationList />
        </main>
    );
}
