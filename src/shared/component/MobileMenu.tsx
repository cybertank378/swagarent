//File: src/shared/ui/component/MobileMenu.tsx
"use client";

import Link from "next/link";

interface MobileMenuProps {
    isOpen: boolean;
    onCloseAction: () => void;
}

export default function MobileMenu({ isOpen, onCloseAction }: MobileMenuProps) {
    return (
        <div
            className={`fixed inset-0 z-40 bg-black bg-opacity-40 transition-opacity duration-300 ${
                isOpen ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
            onClick={onCloseAction}
        >
            <div
                className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-5 border-b border-gray-200 flex items-center justify-between">
                    <span className="font-semibold text-lg text-neutral-800">Menu</span>
                    <button
                        onClick={onCloseAction}
                        className="text-neutral-500 hover:text-neutral-900"
                    >
                        ✕
                    </button>
                </div>
                <nav className="p-5 space-y-4">
                    <Link
                        href="/"
                        onClick={onCloseAction}
                        className="block text-sm text-neutral-700 hover:text-green-600"
                    >
                        Home
                    </Link>
                    <Link
                        href="/vehicle"
                        onClick={onCloseAction}
                        className="block text-sm text-neutral-700 hover:text-green-600"
                    >
                        Kendaraan
                    </Link>
                    <Link
                        href="/destinations"
                        onClick={onCloseAction}
                        className="block text-sm text-neutral-700 hover:text-green-600"
                    >
                        Destinasi
                    </Link>
                    <Link
                        href="/contact"
                        onClick={onCloseAction}
                        className="block text-sm text-neutral-700 hover:text-green-600"
                    >
                        Hubungi Kami
                    </Link>
                    {/*<Link href="/about" onClick={onCloseAction} className="block text-sm text-neutral-700 hover:text-green-600">Tentang Kami</Link>*/}
                    <hr className="border-neutral-200" />
                    {/*<Link href="/login" onClick={onCloseAction} className="block text-sm text-neutral-700 hover:text-neutral-900">Sign in</Link>*/}
                </nav>
            </div>
        </div>
    );
}
