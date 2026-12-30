// Files: src/sections/landing/molecules/HeroCarousel.tsx
"use client";

import { type TouchEvent, useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import { DEFAULT_HERO_SLIDES, type HeroResponseDTO } from "@/modules/hero/domain/dto/HeroDTO";
import { HeroSlide, type HeroSlideItem } from "@/sections/landing/atoms/HeroSlide";

const AUTO_SLIDE_INTERVAL_MS = 5500;
const SWIPE_THRESHOLD_PX = 40;

interface HeroCarouselProps {
    slides?: ReadonlyArray<HeroResponseDTO>;
}

function mapHeroToSlideItem(hero: HeroResponseDTO): HeroSlideItem {
    return {
        id: hero.id,
        label: hero.imageBack || "Swagarent",
        title: hero.title,
        description: hero.subtitle,
        imageSrc: hero.imageFront,
        imageAlt: hero.title,
        primaryCtaLabel: hero.ctaLabel,
        primaryCtaHref: hero.ctaUrl,
    };
}

export default function HeroCarousel({ slides }: HeroCarouselProps) {
    const activeSlides: ReadonlyArray<HeroSlideItem> =
        slides && slides.length > 0
            ? slides.map(mapHeroToSlideItem)
            : DEFAULT_HERO_SLIDES.map(mapHeroToSlideItem);

    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const touchStartX = useRef<number | null>(null);

    const slideCount = activeSlides.length;

    const goNext = useCallback(() => {
        setActiveIndex((prev) => (prev + 1) % slideCount);
    }, [slideCount]);

    const goPrev = useCallback(() => {
        setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
    }, [slideCount]);

    useEffect(() => {
        if (activeIndex >= slideCount) {
            setActiveIndex(0);
        }
    }, [activeIndex, slideCount]);

    useEffect(() => {
        if (isPaused || slideCount <= 1) return;
        const timer = window.setInterval(goNext, AUTO_SLIDE_INTERVAL_MS);
        return () => window.clearInterval(timer);
    }, [goNext, isPaused, slideCount]);

    const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
        touchStartX.current = event.changedTouches[0]?.screenX ?? null;
        setIsPaused(true);
    };

    const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
        if (touchStartX.current !== null) {
            const diff =
                (event.changedTouches[0]?.screenX ?? touchStartX.current) - touchStartX.current;
            if (Math.abs(diff) > SWIPE_THRESHOLD_PX) {
                if (diff < 0) goNext();
                else goPrev();
            }
            touchStartX.current = null;
        }
        setIsPaused(false);
    };

    return (
        <section
            aria-roledescription="carousel"
            aria-label="Sorotan layanan Swagarent"
            className="relative h-[500px] w-full overflow-hidden bg-obsidian select-none sm:h-[520px] lg:h-[560px]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            {activeSlides.map((slide, index) => (
                <HeroSlide
                    key={slide.id}
                    slide={slide}
                    isActive={index === activeIndex}
                    isFirst={index === 0}
                />
            ))}

            {/* Prev / Next Controls (Desktop & Tablet) */}
            {slideCount > 1 && (
                <>
                    <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Slide sebelumnya"
                        className="absolute top-1/2 left-4 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-obsidian/60 text-white backdrop-blur-sm transition-colors hover:bg-amberaccent sm:flex lg:left-6"
                    >
                        <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        onClick={goNext}
                        aria-label="Slide berikutnya"
                        className="absolute top-1/2 right-4 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-obsidian/60 text-white backdrop-blur-sm transition-colors hover:bg-amberaccent sm:flex lg:right-6"
                    >
                        <FiChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>

                    {/* Indicators (Dots) */}
                    <fieldset
                        aria-label="Indikator slide"
                        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5 border-0 p-0"
                    >
                        {activeSlides.map((slide, index) => {
                            const active = index === activeIndex;
                            return (
                                <button
                                    key={slide.id}
                                    type="button"
                                    onClick={() => setActiveIndex(index)}
                                    aria-label={`Ke slide ${index + 1}`}
                                    aria-current={active ? "true" : undefined}
                                    className={`h-2 rounded-full transition-all ${
                                        active
                                            ? "w-8 bg-amberaccent"
                                            : "w-2.5 bg-white/40 hover:bg-white"
                                    }`}
                                />
                            );
                        })}
                    </fieldset>
                </>
            )}
        </section>
    );
}
