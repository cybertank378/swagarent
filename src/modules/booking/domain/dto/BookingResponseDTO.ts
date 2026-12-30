// Files: src/modules/booking/domain/dto/BookingResponseDTO.ts

export type { BookingResponseDTO } from "@/modules/booking/domain/dto/BookingDTO";

export interface UploadPaymentProofResponse {
    id: string;
    bookingId: string;
    amount: number;
    method: string;
    referenceNo: string | null;
    status: string;
    createdAt: string;
}
