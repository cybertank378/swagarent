// Files: src/app/api/booking/_factory.ts

import { BookingService } from "@/modules/booking/application/services/BookingService";
import { BookingController } from "@/modules/booking/infrastructure/http/BookingController";
import { BookingRepository } from "@/modules/booking/infrastructure/repo/BookingRepository";

export function buildBookingController(): BookingController {
    const repository = new BookingRepository();
    const service = new BookingService(repository);
    return new BookingController(service, repository);
}
