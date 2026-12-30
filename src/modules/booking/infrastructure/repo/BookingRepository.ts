//Files: src/modules/booking/infrastructure/repo/BookingRepository.ts

import type { Booking, Vehicle } from "@/generated/prisma";
import { prisma } from "@/libs/prisma";
import type {
    BookingFilterDTO,
    BookingResponseDTO,
    BookingStatus,
    CreateBookingRecordDTO,
    VehiclePricingInfoDTO,
} from "@/modules/booking/domain/dto/BookingDTO";
import type { BookingRepositoryInterface } from "@/modules/booking/domain/interfaces/BookingRepositoryInterface";

const BLOCKING_STATUSES: BookingStatus[] = ["PENDING", "CONFIRMED", "ONGOING"];

type BookingWithVehicle = Booking & {
    vehicle?: Pick<Vehicle, "name"> | null;
};

function toBookingDTO(row: BookingWithVehicle): BookingResponseDTO {
    return {
        id: row.id,
        bookingCode: row.bookingCode,
        userId: row.userId,
        vehicleId: row.vehicleId,
        vehicleName: row.vehicle?.name,
        startDate: row.startDate.toISOString(),
        endDate: row.endDate.toISOString(),
        totalDays: row.totalDays,
        serviceType: row.serviceType,
        pricePerDay: Number(row.pricePerDay),
        driverFeePerDay: Number(row.driverFeePerDay),
        totalPrice: Number(row.totalPrice),
        status: row.status,
        customerName: row.customerName,
        customerPhone: row.customerPhone,
        pickupLocation: row.pickupLocation,
        notes: row.notes,
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
    };
}

export class BookingRepository implements BookingRepositoryInterface {
    async findAll(filter?: BookingFilterDTO): Promise<BookingResponseDTO[]> {
        const rows = await prisma.booking.findMany({
            where: {
                ...(filter?.userId ? { userId: filter.userId } : {}),
                ...(filter?.vehicleId ? { vehicleId: filter.vehicleId } : {}),
                ...(filter?.status ? { status: filter.status } : {}),
            },
            include: {
                vehicle: {
                    select: { name: true },
                },
            },
            orderBy: { createdAt: "desc" },
        });

        return rows.map(toBookingDTO);
    }

    async findById(id: string): Promise<BookingResponseDTO | null> {
        const row = await prisma.booking.findFirst({
            where: { id },
            include: {
                vehicle: {
                    select: { name: true },
                },
            },
        });

        return row ? toBookingDTO(row) : null;
    }

    async findVehicleForBooking(vehicleId: string): Promise<VehiclePricingInfoDTO | null> {
        const vehicle = await prisma.vehicle.findUnique({
            where: { id: vehicleId },
            select: {
                id: true,
                name: true,
                pricePerDay: true,
                isActive: true,
            },
        });

        if (!vehicle) return null;

        return {
            id: vehicle.id,
            name: vehicle.name,
            pricePerDay: Number(vehicle.pricePerDay),
            isActive: vehicle.isActive,
        };
    }

    async hasOverlappingBooking(
        vehicleId: string,
        startDate: Date,
        endDate: Date,
        excludeBookingId?: string
    ): Promise<boolean> {
        const conflict = await prisma.booking.findFirst({
            where: {
                vehicleId,
                status: { in: BLOCKING_STATUSES },
                startDate: { lte: endDate },
                endDate: { gte: startDate },
                ...(excludeBookingId ? { id: { not: excludeBookingId } } : {}),
            },
            select: { id: true },
        });

        return conflict !== null;
    }

    async create(record: CreateBookingRecordDTO): Promise<BookingResponseDTO> {
        const row = await prisma.booking.create({
            data: {
                userId: record.userId,
                vehicleId: record.vehicleId,
                startDate: record.startDate,
                endDate: record.endDate,
                totalDays: record.totalDays,
                serviceType: record.serviceType,
                pricePerDay: record.pricePerDay,
                driverFeePerDay: record.driverFeePerDay,
                totalPrice: record.totalPrice,
                status: record.status,
                customerName: record.customerName,
                customerPhone: record.customerPhone,
                pickupLocation: record.pickupLocation ?? null,
                notes: record.notes ?? null,
            },
            include: {
                vehicle: {
                    select: { name: true },
                },
            },
        });

        return toBookingDTO(row);
    }

    async updateStatus(id: string, status: BookingStatus): Promise<BookingResponseDTO> {
        const row = await prisma.booking.update({
            where: { id },
            data: { status },
            include: {
                vehicle: {
                    select: { name: true },
                },
            },
        });

        return toBookingDTO(row);
    }

    async delete(id: string): Promise<void> {
        await prisma.booking.delete({
            where: { id },
        });
    }

    async findForPayment(id: string): Promise<{
        id: string;
        userId: string;
        totalPrice: number;
    } | null> {
        const booking = await prisma.booking.findFirst({
            where: { id },
            select: { id: true, userId: true, totalPrice: true },
        });
        if (!booking) return null;
        return {
            id: booking.id,
            userId: booking.userId,
            totalPrice: Number(booking.totalPrice),
        };
    }

    async createPayment(payload: {
        bookingId: string;
        amount: number;
        method: string;
        referenceNo: string | null;
        proofUrl: string;
    }) {
        const payment = await prisma.payment.create({
            data: {
                bookingId: payload.bookingId,
                amount: payload.amount,
                method: payload.method,
                referenceNo: payload.referenceNo,
                proofUrl: payload.proofUrl,
                status: "PENDING",
            },
        });

        return {
            id: payment.id,
            bookingId: payment.bookingId,
            amount: Number(payment.amount),
            method: payment.method,
            referenceNo: payment.referenceNo,
            status: payment.status,
            createdAt: payment.createdAt.toISOString(),
        };
    }

    async getDashboardSummary(): Promise<{
        totalIncoming: number;
        recent: {
            id: string;
            customerName: string;
            vehicleName: string;
            status: string;
            totalPrice: number;
        }[];
    }> {
        const [totalIncoming, rows] = await Promise.all([
            prisma.booking.count({
                where: { status: { in: BLOCKING_STATUSES } },
            }),
            prisma.booking.findMany({
                take: 5,
                orderBy: { createdAt: "desc" },
                include: { vehicle: { select: { name: true } } },
            }),
        ]);

        return {
            totalIncoming,
            recent: rows.map((row) => ({
                id: row.id,
                customerName: row.customerName,
                vehicleName: row.vehicle.name,
                status: row.status,
                totalPrice: Number(row.totalPrice),
            })),
        };
    }

    async getCustomerActiveBookings(userId: string): Promise<
        {
            id: string;
            vehicleName: string;
            startDate: Date;
            endDate: Date;
            totalPrice: number;
            status: string;
        }[]
    > {
        const rows = await prisma.booking.findMany({
            where: {
                userId,
                status: { in: BLOCKING_STATUSES },
            },
            orderBy: { startDate: "asc" },
            include: { vehicle: { select: { name: true } } },
        });

        return rows.map((row) => ({
            id: row.id,
            vehicleName: row.vehicle.name,
            startDate: row.startDate,
            endDate: row.endDate,
            totalPrice: Number(row.totalPrice),
            status: row.status,
        }));
    }
}
