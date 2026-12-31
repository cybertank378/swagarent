// Files: src/shared/ui/layout/front/Layout.tsx
"use client";

import { usePathname } from "next/navigation";
import type React from "react";
import { useEffect, useState } from "react";

import type { SiteSettingDTO } from "@/modules/settings/domain/dto/SiteSettingDTO";
import FloatingMobileNav from "@/shared/ui/layout/front/FloatingMobileNav";
import Footer from "@/shared/ui/layout/front/Footer";
import Header from "@/shared/ui/layout/front/Header";
import BackToTop from "@/shared-ui/components/BackToTop";
import MobileMenu from "@/shared-ui/components/MobileMenu";
import WhatsAppFloatingButton from "@/shared-ui/components/WhatsAppFloatingButton";

const AUTH_ROUTES = new Set([
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/verify-email",
    "/change-password",
]);

interface LayoutProps {
    children?: React.ReactNode;
    siteSetting?: SiteSettingDTO;
}

export default function Layout({ children, siteSetting }: LayoutProps) {
    const pathname = usePathname();
    const isAuthPage = AUTH_ROUTES.has(pathname);

    const [scroll, setScroll] = useState(false);
    const [isMobileMenu, setMobileMenu] = useState(false);

    const handleMobileMenu = () => {
        setMobileMenu((prev) => !prev);
    };

    useEffect(() => {
        if (isAuthPage) return;
        const handleScroll = () => {
            setScroll(window.scrollY > 24);
        };
        handleScroll();
        document.addEventListener("scroll", handleScroll, { passive: true });
        return () => document.removeEventListener("scroll", handleScroll);
    }, [isAuthPage]);

    if (isAuthPage) {
        return (
            <div className="min-h-screen w-full overflow-x-hidden bg-alabaster text-obsidian">
                {children}
            </div>
        );
    }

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
            <FloatingMobileNav whatsappNumber={siteSetting?.whatsapp} />
            <div className="fixed right-4 bottom-4 z-40 hidden items-center gap-3 sm:right-6 sm:bottom-6 md:flex">
                <BackToTop target="#top" />
                <WhatsAppFloatingButton phoneNumber={siteSetting?.whatsapp} />
            </div>
        </div>
    );
}
