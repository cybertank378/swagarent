//Files: src/modules/booking/application/services/BookingService.ts

import { Result } from "@/core/base/Result";
import { AppError } from "@/core/errors/AppError";
import type {
    BookingFilterDTO,
    BookingResponseDTO,
    BookingStatus,
    CreateBookingInputDTO,
} from "@/modules/booking/domain/dto/BookingDTO";
import type { BookingRepositoryInterface } from "@/modules/booking/domain/interfaces/BookingRepositoryInterface";
import { calculateBookingPrice } from "@/modules/booking/domain/services/BookingPricing";

export class BookingService {
    constructor(private readonly repo: BookingRepositoryInterface) {}

    async findAll(filter?: BookingFilterDTO): Promise<Result<BookingResponseDTO[]>> {
        try {
            const list = await this.repo.findAll(filter);
            return Result.ok(list);
        } catch (error) {
            return Result.fail(
                error instanceof AppError
                    ? error
                    : new AppError("Gagal memuat daftar booking", 500, "BOOKING_FETCH_ERROR")
            );
        }
    }

    async findById(id: string): Promise<Result<BookingResponseDTO>> {
        try {
            const booking = await this.repo.findById(id);
            if (!booking) {
                return Result.fail(
                    new AppError("Booking tidak ditemukan", 404, "BOOKING_NOT_FOUND")
                );
            }
            return Result.ok(booking);
        } catch (error) {
            return Result.fail(
                error instanceof AppError
                    ? error
                    : new AppError("Gagal memuat detail booking", 500, "BOOKING_FETCH_ERROR")
            );
        }
    }

    async create(input: CreateBookingInputDTO): Promise<Result<BookingResponseDTO>> {
        try {
            const vehicle = await this.repo.findVehicleForBooking(input.vehicleId);
            if (!vehicle?.isActive) {
                return Result.fail(
                    new AppError(
                        "Kendaraan tidak ditemukan atau sedang tidak aktif",
                        404,
                        "VEHICLE_NOT_AVAILABLE"
                    )
                );
            }

            // Prevent double booking (date overlap check against active bookings)
            const hasConflict = await this.repo.hasOverlappingBooking(
                input.vehicleId,
                input.startDate,
                input.endDate
            );

            if (hasConflict) {
                return Result.fail(
                    new AppError(
                        "Jadwal kendaraan sudah dibooking pada rentang tanggal tersebut",
                        409,
                        "BOOKING_DATE_CONFLICT"
                    )
                );
            }

            // Server-side price calculation (never trust client price inputs)
            const pricing = calculateBookingPrice(
                vehicle.pricePerDay,
                input.startDate,
                input.endDate,
                input.serviceType
            );

            const created = await this.repo.create({
                ...input,
                totalDays: pricing.totalDays,
                pricePerDay: pricing.pricePerDay,
                driverFeePerDay: pricing.driverFeePerDay,
                totalPrice: pricing.totalPrice,
                status: "PENDING",
            });

            return Result.ok(created);
        } catch (error) {
            return Result.fail(
                error instanceof AppError
                    ? error
                    : new AppError("Gagal membuat booking", 500, "BOOKING_CREATE_ERROR")
            );
        }
    }

    async updateStatus(id: string, status: BookingStatus): Promise<Result<BookingResponseDTO>> {
        try {
            const existing = await this.repo.findById(id);
            if (!existing) {
                return Result.fail(
                    new AppError("Booking tidak ditemukan", 404, "BOOKING_NOT_FOUND")
                );
            }

            const updated = await this.repo.updateStatus(id, status);
            return Result.ok(updated);
        } catch (error) {
            return Result.fail(
                error instanceof AppError
                    ? error
                    : new AppError("Gagal memperbarui status booking", 500, "BOOKING_UPDATE_ERROR")
            );
        }
    }

    async delete(id: string): Promise<Result<{ success: boolean }>> {
        try {
            const existing = await this.repo.findById(id);
            if (!existing) {
                return Result.fail(
                    new AppError("Booking tidak ditemukan", 404, "BOOKING_NOT_FOUND")
                );
            }

            await this.repo.delete(id);
            return Result.ok({ success: true });
        } catch (error) {
            return Result.fail(
                error instanceof AppError
                    ? error
                    : new AppError("Gagal menghapus booking", 500, "BOOKING_DELETE_ERROR")
            );
        }
    }
}
