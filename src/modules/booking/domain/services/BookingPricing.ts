//Files: src/modules/booking/domain/services/BookingPricing.ts

import type { BookingServiceType } from "@/modules/booking/domain/dto/BookingDTO";

export const DRIVER_FEE_PER_DAY = 150_000;
const MS_PER_DAY = 1000 * 60 * 60 * 24;

export interface BookingPriceBreakdown {
    totalDays: number;
    pricePerDay: number;
    driverFeePerDay: number;
    totalPrice: number;
}

export function calculateTotalDays(startDate: Date, endDate: Date): number {
    const startUtc = Date.UTC(
        startDate.getUTCFullYear(),
        startDate.getUTCMonth(),
        startDate.getUTCDate()
    );
    const endUtc = Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate());
    const diffDays = Math.floor((endUtc - startUtc) / MS_PER_DAY);

    if (diffDays < 0) {
        throw new Error("Tanggal selesai harus sama atau setelah tanggal mulai");
    }

    return Math.max(1, diffDays);
}

export function calculateBookingPrice(
    pricePerDay: number,
    startDate: Date,
    endDate: Date,
    serviceType: BookingServiceType
): BookingPriceBreakdown {
    const totalDays = calculateTotalDays(startDate, endDate);
    const driverFeePerDay = serviceType === "WITH_DRIVER" ? DRIVER_FEE_PER_DAY : 0;
    const totalPrice = totalDays * (pricePerDay + driverFeePerDay);

    return {
        totalDays,
        pricePerDay,
        driverFeePerDay,
        totalPrice,
    };
}

export function hasDateOverlap(
    existingStart: Date,
    existingEnd: Date,
    requestedStart: Date,
    requestedEnd: Date
): boolean {
    return (
        existingStart.getTime() <= requestedEnd.getTime() &&
        existingEnd.getTime() >= requestedStart.getTime()
    );
}
