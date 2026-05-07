'use client';

import Image from "next/image";
import { useState } from "react";

const packages = [
    {
        title: "Paket Tour A",
        image: "/assets/images/destinasi/borobudur.jpg",
        destinations: ["Borobudur Temple", "Lava Tour Merapi", "Prambanan Temple"],
    },
    {
        title: "Paket Tour B",
        image: "/assets/images/destinasi/bali.jpg",
        destinations: ["Tanah Lot", "Uluwatu Temple", "Tegallalang Rice Terrace"],
    },
    {
        title: "Paket Tour C",
        image: "/assets/images/destinasi/lombok.jpg",
        destinations: ["Gili Trawangan", "Mount Rinjani", "Senggigi Beach"],
    },
];

export default function DestinationList() {
    const [filter, setFilter] = useState("");

    const filteredPackages = packages.filter((pkg) =>
        pkg.title.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <section className="py-16 bg-neutral-50">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-2xl font-bold text-neutral-800 mb-4">
                    Daftar Paket Wisata
                </h2>
                <p className="text-neutral-500 mb-6">
                    Jelajahi berbagai tempat menarik dengan paket wisata pilihan kami
                </p>

                <div className="mb-6">
                    <input
                        type="text"
                        placeholder="Cari paket tour..."
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="w-full sm:w-1/2 border border-neutral-300 rounded-lg px-4 py-2 text-sm"
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {filteredPackages.map((pkg, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-lg overflow-hidden shadow border"
                        >
                            <div className="relative h-48 w-full">
                                <Image
                                    src={pkg.image}
                                    alt={pkg.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="bg-orange-500 text-white px-4 py-2 text-sm font-semibold">
                                {pkg.title}
                            </div>
                            <ul className="p-4 text-sm text-neutral-700 space-y-1">
                                {pkg.destinations.map((place, idx) => (
                                    <li key={idx} className="flex gap-2">
                                        <span className="mt-1">•</span>
                                        <span>{place}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
