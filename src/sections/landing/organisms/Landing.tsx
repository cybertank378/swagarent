
//File : src/sections/landing/organisms/Landing.tsx
import HeroCarousel from "@/sections/landing/molecules/HeroSection";
import BookingSection from "@/sections/landing/molecules/BookingSection";
import VehicleSection from "@/sections/landing/molecules/VehicleSection";
import ServicesSection from "@/sections/landing/molecules/ServicesSection";
import AdvantagesSection from "@/sections/landing/molecules/AdvantagesSection";
import TestimonialsSection from "@/sections/landing/molecules/TestimonialsSection";
import ContactSection from "@/sections/landing/molecules/ContactSection";
import NewsletterSection from "@/sections/landing/molecules/NewsletterSection";
import DestinationSection from "@/sections/landing/molecules/DestinationSections";

export default function LandingPage() {
    return (
        <>
            <HeroCarousel />
            <BookingSection />

            <VehicleSection
                title="Pilihan Kendaraan Kami"
                subtitle="Wujudkan perjalanan impian Anda dengan kendaraan terbaik dari kami"
            />
            <DestinationSection />
            <ServicesSection />
            <AdvantagesSection />
            <TestimonialsSection />
            <ContactSection />
            <NewsletterSection />
        </>
    );
}

