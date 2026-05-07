"use client";

import Image from "next/image";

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

export default function DestinationSection() {
    return (
        <section className="py-12 bg-gray-50">
            <div className="max-w-6xl mx-auto px-4">
                <h2 className="text-2xl font-semibold text-gray-800 text-center mb-8">
                    Paket Destinasi Wisata
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {packages.map((pkg) => (
                        <div
                            key={pkg.title}
                            className="bg-white rounded-lg overflow-hidden shadow border border-gray-200 flex flex-col"
                        >
                            {/* Gambar */}
                            <div className="relative h-56 w-full">
                                <Image
                                    src={pkg.image}
                                    alt={pkg.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Judul */}
                            <div className="bg-orange-500 text-white text-sm font-semibold px-4 py-2">
                                {pkg.title}
                            </div>

                            {/* Daftar Destinasi */}
                            <ul className="p-4 space-y-2 text-gray-700 text-sm">
                                {pkg.destinations.map((d, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <span className="mt-1">&#8226;</span>
                                        <span>{d}</span>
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
