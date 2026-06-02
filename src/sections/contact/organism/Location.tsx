// Files: src/components/Location.tsx

import { COMPANY } from "@/libs/company/company.config";

export default function Location() {
    const fullAddress = [COMPANY.address, COMPANY.city, COMPANY.province, COMPANY.postalCode]
        .filter(Boolean)
        .join(", ");

    return (
        <div className="h-full w-full">
            <p className="mb-4 text-sm font-bold text-neutral-700">
                {COMPANY.address}
                <br />
                {COMPANY.city} {COMPANY.postalCode}
            </p>

            <div className="overflow-hidden rounded-lg shadow">
                <iframe
                    title={`${COMPANY.name} Location`}
                    src={COMPANY.mapEmbedUrl}
                    className="h-75 w-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>

            <div className="mt-3">
                <a
                    href={COMPANY.mapEmbedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-primary hover:underline"
                >
                    Buka di Google Maps
                </a>
            </div>
        </div>
    );
}
