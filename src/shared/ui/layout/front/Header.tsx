//File: src/shared/ui/layout/front/Header.tsx
"use client";
import Image from "next/image";
import Link from "next/link";

interface HeaderProps {
    scroll: boolean;
    handleMobileMenuAction: () => void;
}

export default function Header({ scroll, handleMobileMenuAction }: HeaderProps) {
    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all ${scroll ? "shadow-md bg-white" : "bg-transparent"}`}
        >
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2">
                    <Image src="/assets/logo/logo.png" alt="Swaga Rent" width={100} height={50} />
                </Link>

                {/* Navigation Menu (Center) */}
                <nav className="hidden lg:flex space-x-6 mx-auto">
                    <Link href="/" className="text-sm text-neutral-700 hover:text-green-600">
                        Home
                    </Link>
                    <Link href="/vehicle" className="text-sm text-neutral-700 hover:text-green-600">
                        Kendaraan
                    </Link>
                    <Link
                        href="/destination"
                        className="text-sm text-neutral-700 hover:text-green-600"
                    >
                        Destinasi
                    </Link>
                    <Link href="/contact" className="text-sm text-neutral-700 hover:text-green-600">
                        Hubungi Kami
                    </Link>
                    {/* <Link href="/about" className="text-sm text-neutral-700 hover:text-green-600">Tentang Kami</Link>*/}
                </nav>

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                    {/* <Link href="/login" className="text-sm text-neutral-700 hover:text-neutral-900 hidden lg:block">Sign in</Link>*/}
                    {/* Mobile Menu Button */}
                    <button
                        onClick={handleMobileMenuAction}
                        className="lg:hidden p-1.5 rounded-md border border-neutral-300"
                    >
                        <svg
                            className="w-5 h-5 text-neutral-700"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
}
