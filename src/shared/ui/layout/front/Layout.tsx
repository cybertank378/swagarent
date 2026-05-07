//File: src/shared/ui/layout/front/Layout.tsx
'use client';

import React, { useEffect, useState } from "react";
import Header from "@/shared/ui/layout/front/Header";
import Footer from "@/shared/ui/layout/front/Footer";
import MobileMenu from "@/shared/component/MobileMenu";
import BackToTop from "@/shared/component/BackToTop";
import WhatsAppFloatingButton from "@/shared/component/WhatsAppFloatingButton";

interface LayoutProps {
    children?: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    const [scroll, setScroll] = useState(false);
    const [isMobileMenu, setMobileMenu] = useState(false);

    const handleMobileMenu = () => {
        setMobileMenu((prev) => !prev);
    };

    useEffect(() => {
        const handleScroll = () => {
            setScroll(window.scrollY > 100);
        };
        document.addEventListener("scroll", handleScroll);
        return () => document.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <div id="top" />
            <Header scroll={scroll} handleMobileMenuAction={handleMobileMenu} />
            <MobileMenu isOpen={isMobileMenu} onCloseAction={handleMobileMenu} />

            <main className="main">
                {children}
            </main>

            <Footer />
            <div className="fixed bottom-6 right-6 z-50 flex flex-row items-center gap-6">
                <BackToTop target="#top" />
                <WhatsAppFloatingButton />
            </div>
        </>
    );
}

