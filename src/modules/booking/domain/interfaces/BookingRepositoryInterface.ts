//Files: src/modules/booking/domain/interfaces/BookingRepositoryInterface.ts

import type {
    BookingFilterDTO,
    BookingResponseDTO,
    BookingStatus,
    CreateBookingRecordDTO,
    VehiclePricingInfoDTO,
} from "@/modules/booking/domain/dto/BookingDTO";

export interface BookingRepositoryInterface {
    findAll(filter?: BookingFilterDTO): Promise<BookingResponseDTO[]>;
    findById(id: string): Promise<BookingResponseDTO | null>;
    findVehicleForBooking(vehicleId: string): Promise<VehiclePricingInfoDTO | null>;
    hasOverlappingBooking(
        vehicleId: string,
        startDate: Date,
        endDate: Date,
        excludeBookingId?: string
    ): Promise<boolean>;
    create(record: CreateBookingRecordDTO): Promise<BookingResponseDTO>;
    updateStatus(id: string, status: BookingStatus): Promise<BookingResponseDTO>;
    delete(id: string): Promise<void>;
}
