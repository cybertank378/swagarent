//File:  sections/contact/organism/ContactSection.tsx
import ContactForm from "@/sections/contact/molecules/ContactForm";
import Location from "@/sections/contact/organism/Location";

export default function ContactSection() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                    {/* Left: Contact Form */}
                    <div className="flex flex-col justify-between h-full">
                        <h4 className="text-xl font-semibold text-neutral-800 mb-6">
                            Hubungi Kami
                        </h4>
                        <ContactForm />
                    </div>

                    {/* Right: Location */}
                    <div className="flex flex-col justify-between h-full">
                        <h4 className="text-xl font-semibold text-neutral-800 mb-6">Lokasi Kami</h4>
                        <Location />
                    </div>
                </div>
            </div>
        </section>
    );
}
