//File: src/shared/ui/layout/front/Layout.tsx
"use client";

import type React from "react";
import { useEffect, useState } from "react";
import type { SiteSettingDTO } from "@/modules/settings/domain/dto/SiteSettingDTO";
import FloatingMobileNav from "@/shared/ui/layout/front/FloatingMobileNav";
import Footer from "@/shared/ui/layout/front/Footer";
import Header from "@/shared/ui/layout/front/Header";
import BackToTop from "@/shared-ui/components/BackToTop";
import MobileMenu from "@/shared-ui/components/MobileMenu";
import WhatsAppFloatingButton from "@/shared-ui/components/WhatsAppFloatingButton";

interface LayoutProps {
    children?: React.ReactNode;
    siteSetting?: SiteSettingDTO;
}

export default function Layout({ children, siteSetting }: LayoutProps) {
    const [scroll, setScroll] = useState(false);
    const [isMobileMenu, setMobileMenu] = useState(false);

    const handleMobileMenu = () => {
        setMobileMenu((prev) => !prev);
    };

    useEffect(() => {
        const handleScroll = () => {
            setScroll(window.scrollY > 24);
        };
        handleScroll();
        document.addEventListener("scroll", handleScroll, { passive: true });
        return () => document.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="flex min-h-screen flex-col overflow-x-hidden bg-alabaster text-obsidian">
            <div id="top" />
            <Header
                scroll={scroll}
                isMobileMenuOpen={isMobileMenu}
                handleMobileMenuAction={handleMobileMenu}
            />
            <MobileMenu isOpen={isMobileMenu} onCloseAction={() => setMobileMenu(false)} />

            <main className="w-full flex-1 overflow-x-hidden">{children}</main>

            <Footer siteSetting={siteSetting} />
            <div className="pb-20 md:hidden" aria-hidden="true" />
            <FloatingMobileNav whatsappNumber={siteSetting?.whatsapp} />
            <div className="fixed right-4 bottom-4 z-40 hidden items-center gap-3 sm:right-6 sm:bottom-6 md:flex">
                <BackToTop target="#top" />
                <WhatsAppFloatingButton phoneNumber={siteSetting?.whatsapp} />
            </div>
        </div>
    );
}
