//File : src/sections/contact/molecules/ContactCard.tsx
import Link from "next/link";
import { FaEnvelope, FaMapMarkedAlt, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

interface ContactCardProps {
    city: string;
    address: string;
    phone: string;
    email: string;
}

export default function ContactCard({ city, address, phone, email }: ContactCardProps) {
    return (
        <div className="p-6 border rounded-xl shadow-sm bg-white">
            <div className="mb-4">
                <FaMapMarkedAlt size={32} aria-label={city} title={city} />
            </div>
            <h5 className="text-lg font-semibold text-neutral-800 mb-2">{city}</h5>
            <ul className="space-y-2 text-sm text-neutral-600">
                <li className="flex items-start gap-2">
                    <FaMapMarkerAlt size={18} className="mt-1 text-neutral-700" />
                    <Link
                        href="https://www.google.com/maps?q=-6.223412,106.807577"
                        className="hover:underline"
                    >
                        {address}
                    </Link>
                </li>
                <li className="flex items-start gap-2">
                    <FaPhoneAlt size={18} className="mt-1 text-neutral-700" />
                    <Link href={`tel:${phone}`} className="hover:underline">
                        {phone}
                    </Link>
                </li>
                <li className="flex items-start gap-2">
                    <FaEnvelope size={18} className="mt-1 text-neutral-700" />
                    <Link href={`mailto:${email}`} className="hover:underline">
                        {email}
                    </Link>
                </li>
            </ul>
        </div>
    );
}
