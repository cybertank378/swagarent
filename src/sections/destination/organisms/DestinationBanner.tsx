"use client";

import Image from "next/image";

// Komponen Banner Destinasi
export default function DestinationBanner() {
    return (
        <section className="relative py-12 bg-neutral-50">
            {/* Gambar banner destinasi */}
            <div className="max-w-7xl mx-auto overflow-hidden rounded-xl">
                <Image
                    src="/assets/images/headers/paket-wisata.png"
                    alt="Banner Destinasi"
                    width={1920}
                    height={500}
                    className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover"
                    priority
                />
            </div>

            {/* Konten teks di atas gambar */}
            <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
                <div className="inline-block bg-yellow-100 text-yellow-900 px-4 py-1 rounded-md text-sm mb-4 font-semibold">
                    Jelajahi destinasi terbaik di Indonesia
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 drop-shadow-lg">
                    Paket Wisata Eksklusif & Terjangkau
                </h1>
                <p className="text-base sm:text-lg text-white/80 max-w-xl drop-shadow">
                    Temukan tempat liburan impian Anda dari Bali hingga Raja Ampat
                </p>
            </div>
        </section>
    );
}
