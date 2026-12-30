// Files: src/modules/booking/domain/dto/BookingRequestDTO.ts

import type { BookingServiceType, BookingStatus } from "@/modules/booking/domain/dto/BookingDTO";

export interface BookingFilterQueryDTO {
    status?: BookingStatus;
    vehicleId?: string;
}

export interface CreateBookingPayload {
    vehicleId: string;
    startDate: string;
    endDate: string;
    serviceType: BookingServiceType;
    customerName: string;
    customerPhone: string;
    pickupLocation?: string;
    notes?: string;
}

export interface UploadPaymentProofPayload {
    bookingId: string;
    file: File;
    method: string;
    referenceNo?: string;
}
