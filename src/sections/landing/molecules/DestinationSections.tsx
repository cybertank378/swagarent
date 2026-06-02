"use client";

import Image from "next/image";

/* =========================================================
 PACKAGES
========================================================= */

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

/* =========================================================
 COMPONENT
========================================================= */

export default function DestinationSection() {
    return (
        <section className="bg-gray-50 py-12">
            <div className="mx-auto max-w-6xl px-4">
                <h2 className="mb-8 text-center text-2xl font-semibold text-gray-800">
                    Paket Destinasi Wisata
                </h2>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {packages.map((pkg) => (
                        <div
                            key={pkg.title}
                            className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow"
                        >
                            <div className="relative h-56 w-full">
                                <Image
                                    src={pkg.image}
                                    alt={pkg.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="bg-orange-500 px-4 py-2 text-sm font-semibold text-white">
                                {pkg.title}
                            </div>

                            <ul className="space-y-2 p-4 text-sm text-gray-700">
                                {pkg.destinations.map((destination) => (
                                    <li key={destination} className="flex items-start gap-2">
                                        <span className="mt-1">&#8226;</span>

                                        <span>{destination}</span>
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
