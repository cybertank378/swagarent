import {
    FuelType,
    PrismaClient,
    TransmissionType,
    VehicleStatus,
    VehicleType,
} from "@/generated/prisma";

import fs from "fs";
import path from "path";

interface VehicleJson {
    slug: string;
    name: string;
    subtitle: string;
    location: string;
    fuel: string;
    transmission: string;
    seats: number;
    price: string;
    imageBanner: string;
    gallery: string[];
    overview: string;
    terms: string[];
    excluded: string[];
    faq: {
        question: string;
        answer: string;
    }[];
}

const parsePrice = (price: string) =>
    Number(price.replace(/[^\d]/g, ""));

const fuelMap: Record<string, FuelType> = {
    BENSIN: FuelType.BENSIN,
    DIESEL: FuelType.DIESEL,
    HYBRID: FuelType.HYBRID,
};

const transmissionMap: Record<
    string,
    TransmissionType
> = {
    MANUAL: TransmissionType.MANUAL,
    AUTOMATIC: TransmissionType.AUTOMATIC,
};

export async function vehicleSeeder(
    prisma: PrismaClient,
) {
    console.log("🚗 Vehicle seeder...");

    const filePath = path.join(
        process.cwd(),
        "prisma/data/vehicle.json",
    );

    const vehicles: VehicleJson[] =
        JSON.parse(
            fs.readFileSync(filePath, "utf-8"),
        );

    for (const vehicle of vehicles) {
        const exists =
            await prisma.vehicle.findUnique({
                where: {
                    slug: vehicle.slug,
                },
            });

        if (exists) {
            console.log(
                `⚠️ ${vehicle.slug} exists`,
            );

            continue;
        }

        await prisma.vehicle.create({
            data: {
                slug: vehicle.slug,
                name: vehicle.name,
                subtitle: vehicle.subtitle,

                type: VehicleType.CAR,

                location: vehicle.location,

                fuel:
                    fuelMap[
                        vehicle.fuel.toUpperCase()
                        ],

                transmission:
                    transmissionMap[
                        vehicle.transmission.toUpperCase()
                        ],

                seats: vehicle.seats,

                pricePerDay: parsePrice(
                    vehicle.price,
                ),

                imageBanner:
                vehicle.imageBanner,

                overview: vehicle.overview,

                status:
                VehicleStatus.AVAILABLE,

                galleries: {
                    create: vehicle.gallery.map(
                        (imageUrl, index) => ({
                            imageUrl,
                            sortOrder: index + 1,
                        }),
                    ),
                },

                terms: {
                    create: vehicle.terms.map(
                        (content, index) => ({
                            content,
                            sortOrder: index + 1,
                        }),
                    ),
                },

                excluded: {
                    create: vehicle.excluded.map(
                        (content, index) => ({
                            content,
                            sortOrder: index + 1,
                        }),
                    ),
                },

                faqs: {
                    create: vehicle.faq.map(
                        (faq, index) => ({
                            question: faq.question,
                            answer: faq.answer,
                            sortOrder: index + 1,
                        }),
                    ),
                },
            },
        });

        console.log(
            `✅ ${vehicle.name}`,
        );
    }
}