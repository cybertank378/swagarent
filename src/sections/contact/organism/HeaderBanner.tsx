//File:  sections/contact/organism/HeaderBanner.tsx
import Image from "next/image";

export default function HeaderBanner() {
    return (
        <div className="relative py-12 bg-neutral-50">
            <div className="max-w-7xl mx-auto overflow-hidden rounded-xl">
                <Image
                    src="/assets/images/headers/contact-header.png"
                    alt="Banner"
                    width={1920}
                    height={500}
                    className="w-full h-auto object-cover"
                />
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <h2 className="text-white text-3xl font-bold text-center">Hubungi Kami</h2>
            </div>
        </div>
    );
}


