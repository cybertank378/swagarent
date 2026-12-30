//Files: src/modules/booking/domain/dto/BookingDTO.ts

import type { BookingServiceType, BookingStatus } from "@/generated/prisma";

export type { BookingServiceType, BookingStatus };

export interface BookingResponseDTO {
    id: string;
    bookingCode: string;
    userId: string;
    vehicleId: string;
    vehicleName?: string;
    startDate: string;
    endDate: string;
    totalDays: number;
    serviceType: BookingServiceType;
    pricePerDay: number;
    driverFeePerDay: number;
    totalPrice: number;
    status: BookingStatus;
    customerName: string;
    customerPhone: string;
    pickupLocation: string | null;
    notes: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface BookingFilterDTO {
    userId?: string;
    vehicleId?: string;
    status?: BookingStatus;
}

export interface CreateBookingInputDTO {
    userId: string;
    vehicleId: string;
    startDate: Date;
    endDate: Date;
    serviceType: BookingServiceType;
    customerName: string;
    customerPhone: string;
    pickupLocation?: string | null;
    notes?: string | null;
}

export interface CreateBookingRecordDTO extends CreateBookingInputDTO {
    totalDays: number;
    pricePerDay: number;
    driverFeePerDay: number;
    totalPrice: number;
    status: BookingStatus;
}

export interface VehiclePricingInfoDTO {
    id: string;
    name: string;
    pricePerDay: number;
    isActive: boolean;
}
