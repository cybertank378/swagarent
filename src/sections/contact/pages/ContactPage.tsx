// Files: src/sections/contact/pages/ContactPage.tsx

import type { SiteSettingDTO } from "@/modules/settings/domain/dto/SiteSettingDTO";
import ContactSection from "@/sections/contact/organisms/ContactSection";
import HeaderBanner from "@/sections/contact/organisms/HeaderBanner";

interface ContactPageProps {
    siteSetting: SiteSettingDTO;
}

export default function ContactPage({ siteSetting }: ContactPageProps) {
    return (
        <main className="bg-alabaster py-8">
            <HeaderBanner />
            <ContactSection siteSetting={siteSetting} />
        </main>
    );
}
