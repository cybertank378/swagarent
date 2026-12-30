// Files: src/sections/contact/organisms/ContactSection.tsx

import type { SiteSettingDTO } from "@/modules/settings/domain/dto/SiteSettingDTO";
import ContactForm from "@/sections/contact/molecules/ContactForm";
import Location from "@/sections/contact/organisms/Location";

interface ContactSectionProps {
    siteSetting: SiteSettingDTO;
}

export default function ContactSection({ siteSetting }: ContactSectionProps) {
    return (
        <section className="bg-alabaster py-16">
            <div className="mx-auto max-w-6xl px-4">
                <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2">
                    {/* Left: Contact Form */}
                    <div className="flex h-full flex-col justify-between">
                        <h4 className="mb-6 font-display text-xl font-bold text-obsidian">
                            Hubungi Kami
                        </h4>
                        <ContactForm />
                    </div>

                    {/* Right: Location */}
                    <div className="flex h-full flex-col justify-between">
                        <h4 className="mb-6 font-display text-xl font-bold text-obsidian">
                            Lokasi Kami
                        </h4>
                        <Location siteSetting={siteSetting} />
                    </div>
                </div>
            </div>
        </section>
    );
}
