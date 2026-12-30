import type { DestinationResponseDTO } from "@/modules/destination/domain/dto/DestinationDTO";
import DestinationList from "@/sections/destination/organisms/DestinationList";

interface DestinationsPageProps {
    packages?: ReadonlyArray<DestinationResponseDTO>;
}

export default function DestinationsPage({ packages }: DestinationsPageProps) {
    return (
        <div className="bg-alabaster">
            <DestinationList packages={packages} />
        </div>
    );
}
