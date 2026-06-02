//File: sections/contact/pages/ContactPage.tsx

import ContactSection from "@/sections/contact/organism/ContactSection";
import HeaderBanner from "@/sections/contact/organism/HeaderBanner";

export default function ContactPage() {
    return (
        <main className="py-8 bg-white">
            <HeaderBanner />
            <ContactSection />
        </main>
    );
}
