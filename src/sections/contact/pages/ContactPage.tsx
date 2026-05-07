//File: sections/contact/pages/ContactPage.tsx
import HeaderBanner from "@/sections/contact/organism/HeaderBanner";
import ContactSection from "@/sections/contact/organism/ContactSection";

export default function ContactPage() {
    return (
        <main className="py-8 bg-white">
            <HeaderBanner />
            <ContactSection />
        </main>
    );
}

