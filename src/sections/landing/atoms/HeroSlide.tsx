// Files: src/sections/landing/atoms/HeroSlide.tsx

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export interface HeroSlideItem {
    id: string;
    label: string;
    title: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel?: string;
    secondaryCtaHref?: string;
}

interface HeroSlideProps {
    slide: HeroSlideItem;
    isActive: boolean;
    isFirst: boolean;
}

export function HeroSlide({ slide, isActive, isFirst }: HeroSlideProps) {
    return (
        <div
            className={`absolute inset-0 transition-opacity duration-600 ease-out ${
                isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
            }`}
            aria-hidden={!isActive}
        >
            <Image
                src={slide.imageSrc}
                alt={slide.imageAlt}
                fill
                priority={isFirst}
                sizes="100vw"
                className="object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent" />

            <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl space-y-4 sm:space-y-5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-amberaccent/40 bg-amberaccent/15 px-3 py-1 text-xs font-bold tracking-wider text-amberaccent uppercase">
                        {slide.label}
                    </span>

                    {isFirst ? (
                        <h1 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px]">
                            {slide.title}
                        </h1>
                    ) : (
                        <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px]">
                            {slide.title}
                        </h2>
                    )}

                    <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base lg:text-lg">
                        {slide.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                        <Link
                            href={slide.primaryCtaHref}
                            tabIndex={isActive ? 0 : -1}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amberaccent px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-amberhover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amberaccent"
                        >
                            {slide.primaryCtaLabel}
                            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        {slide.secondaryCtaHref && slide.secondaryCtaLabel && (
                            <Link
                                href={slide.secondaryCtaHref}
                                tabIndex={isActive ? 0 : -1}
                                className="inline-flex min-h-[44px] items-center rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                {slide.secondaryCtaLabel}
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
