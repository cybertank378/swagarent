"use client";

import React from "react";

import { Autoplay, Pagination, Parallax } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import "@/styles/carousel.css";

/* =========================================================
 TYPES
========================================================= */

interface CarouselProps {
    children: React.ReactNode;
}

/* =========================================================
 COMPONENT
========================================================= */

export default function Carousel({ children }: CarouselProps) {
    const slides = React.Children.toArray(children);

    return (
        <Swiper
            modules={[Autoplay, Pagination, Parallax]}
            speed={1000}
            loop
            parallax
            observer
            observeParents
            watchSlidesProgress
            autoplay={{
                delay: 7000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            }}
            pagination={{
                clickable: true,
            }}
            className="parallax-slider"
        >
            {slides.map((slide) => (
                <SwiperSlide key={String((slide as React.ReactElement).key)}>{slide}</SwiperSlide>
            ))}
        </Swiper>
    );
}
