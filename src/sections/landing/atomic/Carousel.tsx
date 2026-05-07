"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Parallax } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "@/styles/carousel.css"; // pastikan file CSS custom ini ada

interface CarouselProps {
    children: React.ReactNode[];
}

export default function Carousel({ children }: CarouselProps) {
    return (
        <Swiper
            modules={[Autoplay, Pagination, Parallax]}
            speed={1000}
            autoplay={{
                delay: 5000,
                disableOnInteraction: false,
            }}
            parallax
            loop
            grabCursor
            centeredSlides
            pagination={{
                clickable: true,
            }}
            className="parallax-slider"
        >
            {React.Children.map(children, (child, index) => (
                <SwiperSlide key={index}>
                    {child}
                </SwiperSlide>
            ))}
        </Swiper>
    );
}
