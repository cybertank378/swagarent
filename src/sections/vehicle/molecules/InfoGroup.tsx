import { FaMapMarkerAlt, FaCogs, FaGasPump, FaUsers, FaSuitcase } from "react-icons/fa";

interface Props {
    transmission: string;
    fuel: string;
    seats: number;
    baggage: number;
    location: string;
}

export default function InfoGroup({ transmission, fuel, seats, baggage, location }: Props) {
    return (
        <div className="flex flex-wrap gap-6 text-sm text-neutral-600 border-y border-neutral-200 py-4">
            <div className="flex items-center gap-1">
                <FaCogs /> {transmission}
            </div>
            <div className="flex items-center gap-1">
                <FaGasPump /> {fuel}
            </div>
            <div className="flex items-center gap-1">
                <FaUsers /> {seats} seats
            </div>
            <div className="flex items-center gap-1">
                <FaSuitcase /> {baggage} bagasi
            </div>
            <div className="flex items-center gap-1">
                <FaMapMarkerAlt /> {location}
            </div>
        </div>
    );
}
