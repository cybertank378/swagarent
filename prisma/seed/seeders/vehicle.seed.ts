// Files: prisma/seed/seeders/vehicle.seed.ts

import fs from "node:fs";
import path from "node:path";

import {
    FuelType,
    type PrismaClient,
    TransmissionType,
    VehicleStatus,
    VehicleType,
} from "@/generated/prisma";
import { logInfo, logSkip, logSuccess } from "../lib/logger";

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

const parsePrice = (price: string): number => Number(price.replace(/[^\d]/g, ""));

const fuelMap: Record<string, FuelType> = {
    BENSIN: FuelType.BENSIN,
    DIESEL: FuelType.DIESEL,
    HYBRID: FuelType.HYBRID,
    ELECTRIC: FuelType.ELECTRIC,
};

const transmissionMap: Record<string, TransmissionType> = {
    MANUAL: TransmissionType.MANUAL,
    AUTOMATIC: TransmissionType.AUTOMATIC,
};

export async function seedVehicles(prisma: PrismaClient): Promise<void> {
    logInfo("Running vehicle seeder...");

    const filePath = path.join(process.cwd(), "prisma", "seed", "data", "vehicle.json");
    const vehicles = JSON.parse(fs.readFileSync(filePath, "utf-8")) as VehicleJson[];

    for (const vehicle of vehicles) {
        const exists = await prisma.vehicle.findUnique({
            where: { slug: vehicle.slug },
            select: { id: true },
        });

        if (exists) {
            logSkip(`Vehicle "${vehicle.slug}" already exists`);
            continue;
        }

        const fuel = fuelMap[vehicle.fuel.toUpperCase()] ?? FuelType.BENSIN;
        const transmission =
            transmissionMap[vehicle.transmission.toUpperCase()] ?? TransmissionType.MANUAL;

        await prisma.vehicle.create({
            data: {
                slug: vehicle.slug,
                name: vehicle.name,
                subtitle: vehicle.subtitle,
                type: VehicleType.CAR,
                location: vehicle.location,
                fuel,
                transmission,
                seats: vehicle.seats,
                pricePerDay: parsePrice(vehicle.price),
                imageBanner: vehicle.imageBanner,
                overview: vehicle.overview,
                status: VehicleStatus.AVAILABLE,
                galleries: {
                    create: vehicle.gallery.map((imageUrl, index) => ({
                        imageUrl,
                        sortOrder: index + 1,
                    })),
                },
                terms: {
                    create: vehicle.terms.map((content, index) => ({
                        content,
                        sortOrder: index + 1,
                    })),
                },
                excluded: {
                    create: vehicle.excluded.map((content, index) => ({
                        content,
                        sortOrder: index + 1,
                    })),
                },
                faqs: {
                    create: vehicle.faq.map((faq, index) => ({
                        question: faq.question,
                        answer: faq.answer,
                        sortOrder: index + 1,
                    })),
                },
            },
        });

        logSuccess(`Vehicle "${vehicle.name}" created`);
    }
}
