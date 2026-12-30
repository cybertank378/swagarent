//File: src/shared/ui/component/BackToTop.tsxa
"use client";
import { useEffect, useState } from "react";

interface BackToTopProps {
    target: string;
}

export default function BackToTop({ target }: BackToTopProps) {
    const [hasScrolled, setHasScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setHasScrolled(window.scrollY > 100);
        };

        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleClick = () => {
        const el = document.querySelector(target);
        if (el) {
            window.scrollTo({
                top: el.getBoundingClientRect().top + window.scrollY,
                behavior: "smooth",
            });
        }
    };

    return hasScrolled ? (
        <button
            type="button"
            onClick={handleClick}
            aria-label="Back to top"
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-gray-300 hover:bg-gray-800 transition-colors"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
                width="20"
                height="20"
                fill="blue"
                aria-hidden="true"
            >
                <path d="M256 64c-6.1 0-12.3 2.3-17 7l-176 176c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0L232 145.9V456c0 13.3 10.7 24 24 24s24-10.7 24-24V145.9l135.1 135.1c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-176-176c-4.7-4.7-10.9-7-17-7z" />
            </svg>
        </button>
    ) : null;
}
