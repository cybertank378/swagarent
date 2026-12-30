// Files: src/sections/contact/organisms/Location.tsx

import { COMPANY } from "@/libs/company/company.config";
import type { SiteSettingDTO } from "@/modules/settings/domain/dto/SiteSettingDTO";

interface LocationProps {
    siteSetting?: SiteSettingDTO;
}

export default function Location({ siteSetting }: LocationProps) {
    const companyName = siteSetting?.companyName || COMPANY.name;
    const address = siteSetting?.address || COMPANY.address;
    const city = siteSetting?.city || COMPANY.city;
    const province = siteSetting?.province || COMPANY.province;
    const phone = siteSetting?.phone || COMPANY.phone;
    const whatsapp = siteSetting?.whatsapp || COMPANY.whatsapp;
    const email = siteSetting?.email || COMPANY.email;
    const operatingHours = siteSetting?.operatingHours || "08:00 - 22:00 WIB";

    return (
        <div className="h-full w-full space-y-4">
            <div className="space-y-1 text-sm text-slate-700">
                <p className="font-bold text-obsidian">{address}</p>
                <p>
                    {[city, province].filter(Boolean).join(", ")} {COMPANY.postalCode}
                </p>
                <p className="pt-1 text-xs text-slate-600">
                    Email: <span className="font-semibold text-obsidian">{email}</span>
                </p>
                <p className="text-xs text-slate-600">
                    Telepon: <span className="font-semibold text-obsidian">{phone}</span> ·
                    WhatsApp: <span className="font-semibold text-obsidian">{whatsapp}</span>
                </p>
                <p className="text-xs font-semibold text-amberaccent">{operatingHours}</p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <iframe
                    title={`${companyName} Location`}
                    src={COMPANY.mapEmbedUrl}
                    className="h-75 w-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>

            <div>
                <a
                    href={COMPANY.mapEmbedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-obsidian transition-colors hover:text-amberaccent"
                >
                    Buka di Google Maps →
                </a>
            </div>
        </div>
    );
}
