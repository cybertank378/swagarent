// Files: src/sections/landing/organisms/Landing.tsx

import { getDestinations } from "@/modules/destination/presentation/server/getDestinations";
import { getHeroes } from "@/modules/hero/presentation/server/getHeroes";
import { getSiteSetting } from "@/modules/settings/presentation/server/getSiteSetting";
import ContactSection from "@/sections/landing/molecules/ContactSection";
import DestinationSection from "@/sections/landing/molecules/DestinationSections";
import HeroCarousel from "@/sections/landing/molecules/HeroCarousel";
import QuickSearchWidget from "@/sections/landing/molecules/QuickSearchWidget";
import TrustStrip from "@/sections/landing/molecules/TrustStrip";
import VehicleSection from "@/sections/landing/organisms/VehicleSection";

export default async function Landing() {
    const [heroes, destinations, siteSetting] = await Promise.all([
        getHeroes(),
        getDestinations(),
        getSiteSetting(),
    ]);

    return (
        <>
            <HeroCarousel slides={heroes} />
            <QuickSearchWidget />
            <TrustStrip />
            <VehicleSection
                title="Armada siap jalan hari ini"
                subtitle="Koleksi Unggulan"
                whatsappNumber={siteSetting.whatsapp}
            />
            <DestinationSection packages={destinations} />
            <ContactSection siteSetting={siteSetting} />
        </>
    );
}
