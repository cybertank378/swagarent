//Files: src/modules/booking/infrastructure/validators/BookingValidator.ts

import { z } from "zod";

export const BookingServiceTypeSchema = z.enum(["SELF_DRIVE", "WITH_DRIVER"]);

export const BookingStatusSchema = z.enum([
    "PENDING",
    "CONFIRMED",
    "ONGOING",
    "COMPLETED",
    "CANCELLED",
]);

export const CreateBookingSchema = z
    .object({
        vehicleId: z.uuid("Format ID kendaraan tidak valid"),
        startDate: z.coerce.date({ error: "Tanggal mulai tidak valid" }),
        endDate: z.coerce.date({ error: "Tanggal selesai tidak valid" }),
        serviceType: BookingServiceTypeSchema.default("SELF_DRIVE"),
        customerName: z.string().min(2, "Nama pemesan minimal 2 karakter").max(120),
        customerPhone: z.string().min(8, "Nomor telepon/WhatsApp tidak valid").max(30),
        pickupLocation: z.string().max(255).optional(),
        notes: z.string().max(1000).optional(),
    })
    .refine((data) => data.endDate.getTime() >= data.startDate.getTime(), {
        path: ["endDate"],
        error: "Tanggal selesai tidak boleh sebelum tanggal mulai",
    });

export const UpdateBookingStatusSchema = z.object({
    status: BookingStatusSchema,
});

export const BookingFilterQuerySchema = z.object({
    vehicleId: z.uuid().optional(),
    status: BookingStatusSchema.optional(),
});
