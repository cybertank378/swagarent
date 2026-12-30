// Files: src/modules/booking/__tests__/BookingPricing.test.ts

import { describe, expect, it, vi } from "vitest";

import { BookingService } from "@/modules/booking/application/services/BookingService";
import type { BookingRepositoryInterface } from "@/modules/booking/domain/interfaces/BookingRepositoryInterface";
import {
    calculateBookingPrice,
    calculateTotalDays,
    DRIVER_FEE_PER_DAY,
    hasDateOverlap,
} from "@/modules/booking/domain/services/BookingPricing";

describe("BookingPricing domain helpers", () => {
    it("calculates at least 1 day for same-day booking", () => {
        const start = new Date("2026-12-30T08:00:00Z");
        const end = new Date("2026-12-30T20:00:00Z");
        expect(calculateTotalDays(start, end)).toBe(1);
    });

    it("calculates exact day difference for multi-day booking", () => {
        const start = new Date("2026-12-01T00:00:00Z");
        const end = new Date("2026-12-04T00:00:00Z");
        expect(calculateTotalDays(start, end)).toBe(3);
    });

    it("throws when endDate is before startDate", () => {
        const start = new Date("2026-12-05T00:00:00Z");
        const end = new Date("2026-12-04T00:00:00Z");
        expect(() => calculateTotalDays(start, end)).toThrow();
    });

    it("calculates SELF_DRIVE price without driver fee", () => {
        const breakdown = calculateBookingPrice(
            500_000,
            new Date("2026-12-01T00:00:00Z"),
            new Date("2026-12-03T00:00:00Z"),
            "SELF_DRIVE"
        );
        expect(breakdown).toEqual({
            totalDays: 2,
            pricePerDay: 500_000,
            driverFeePerDay: 0,
            totalPrice: 1_000_000,
        });
    });

    it("calculates WITH_DRIVER price including server driver fee", () => {
        const breakdown = calculateBookingPrice(
            500_000,
            new Date("2026-12-01T00:00:00Z"),
            new Date("2026-12-03T00:00:00Z"),
            "WITH_DRIVER"
        );
        expect(breakdown).toEqual({
            totalDays: 2,
            pricePerDay: 500_000,
            driverFeePerDay: DRIVER_FEE_PER_DAY,
            totalPrice: 2 * (500_000 + DRIVER_FEE_PER_DAY),
        });
    });

    it("detects overlapping date ranges and allows disjoint ranges", () => {
        const existingStart = new Date("2026-12-10T00:00:00Z");
        const existingEnd = new Date("2026-12-15T00:00:00Z");

        // Overlapping cases
        expect(
            hasDateOverlap(
                existingStart,
                existingEnd,
                new Date("2026-12-12T00:00:00Z"),
                new Date("2026-12-18T00:00:00Z")
            )
        ).toBe(true);
        expect(
            hasDateOverlap(
                existingStart,
                existingEnd,
                new Date("2026-12-08T00:00:00Z"),
                new Date("2026-12-10T00:00:00Z")
            )
        ).toBe(true);

        // Non-overlapping cases
        expect(
            hasDateOverlap(
                existingStart,
                existingEnd,
                new Date("2026-12-16T00:00:00Z"),
                new Date("2026-12-20T00:00:00Z")
            )
        ).toBe(false);
        expect(
            hasDateOverlap(
                existingStart,
                existingEnd,
                new Date("2026-12-01T00:00:00Z"),
                new Date("2026-12-09T00:00:00Z")
            )
        ).toBe(false);
    });
});

describe("BookingService double-booking & server pricing", () => {
    function createMockRepo(
        overrides?: Partial<BookingRepositoryInterface>
    ): BookingRepositoryInterface {
        return {
            findAll: vi.fn().mockResolvedValue([]),
            findById: vi.fn().mockResolvedValue(null),
            findVehicleForBooking: vi.fn().mockResolvedValue({
                id: "veh-1",
                name: "Toyota Avanza",
                pricePerDay: 400_000,
                isActive: true,
            }),
            hasOverlappingBooking: vi.fn().mockResolvedValue(false),
            create: vi.fn().mockImplementation(async (record) => ({
                id: "bk-1",
                bookingCode: "SWG-TEST-001",
                ...record,
                startDate: record.startDate.toISOString(),
                endDate: record.endDate.toISOString(),
                pickupLocation: record.pickupLocation ?? null,
                notes: record.notes ?? null,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            })),
            updateStatus: vi.fn(),
            delete: vi.fn(),
            ...overrides,
        };
    }

    it("rejects overlapping booking with 409 BOOKING_DATE_CONFLICT", async () => {
        const repo = createMockRepo({
            hasOverlappingBooking: vi.fn().mockResolvedValue(true),
        });
        const service = new BookingService(repo);

        const result = await service.create({
            userId: "user-1",
            vehicleId: "veh-1",
            startDate: new Date("2026-12-10T00:00:00Z"),
            endDate: new Date("2026-12-12T00:00:00Z"),
            serviceType: "SELF_DRIVE",
            customerName: "Budi",
            customerPhone: "08123456789",
        });

        expect(result.isFailure).toBe(true);
        expect(result.getError().statusCode).toBe(409);
        expect(repo.create).not.toHaveBeenCalled();
    });

    it("computes totalPrice on the server when creating booking", async () => {
        const repo = createMockRepo();
        const service = new BookingService(repo);

        const result = await service.create({
            userId: "user-1",
            vehicleId: "veh-1",
            startDate: new Date("2026-12-10T00:00:00Z"),
            endDate: new Date("2026-12-12T00:00:00Z"),
            serviceType: "WITH_DRIVER",
            customerName: "Siti",
            customerPhone: "08123456789",
        });

        expect(result.isSuccess).toBe(true);
        expect(result.getValue()?.totalDays).toBe(2);
        expect(result.getValue()?.totalPrice).toBe(2 * (400_000 + DRIVER_FEE_PER_DAY));
    });
});
