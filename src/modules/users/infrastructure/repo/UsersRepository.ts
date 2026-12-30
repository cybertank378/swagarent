// Files: src/modules/users/infrastructure/repo/UsersRepository.ts

import { prisma } from "@/libs/prisma";
import type {
    AdminUserDetail,
    AdminUserListItem,
} from "@/modules/users/domain/dto/UsersResponseDTO";
import type { AppRole } from "@/security/rbacConfig";

export class UsersRepository {
    async list(filter?: { role?: AppRole; search?: string }): Promise<AdminUserListItem[]> {
        const search = filter?.search?.trim();

        const rows = await prisma.user.findMany({
            where: {
                ...(filter?.role ? { role: { code: filter.role } } : {}),
                ...(search
                    ? {
                          OR: [
                              { name: { contains: search, mode: "insensitive" } },
                              { email: { contains: search, mode: "insensitive" } },
                          ],
                      }
                    : {}),
            },
            select: {
                id: true,
                name: true,
                email: true,
                isActive: true,
                emailVerified: true,
                createdAt: true,
                role: { select: { code: true } },
            },
            orderBy: { createdAt: "desc" },
        });

        return rows.map((row) => ({
            id: row.id,
            name: row.name,
            email: row.email,
            role: row.role?.code ?? "CUSTOMER",
            isActive: row.isActive,
            emailVerified: row.emailVerified ? row.emailVerified.toISOString() : null,
            createdAt: row.createdAt.toISOString(),
        }));
    }

    async findById(id: string): Promise<AdminUserDetail | null> {
        const row = await prisma.user.findFirst({
            where: { id },
            select: {
                id: true,
                name: true,
                email: true,
                isActive: true,
                emailVerified: true,
                createdAt: true,
                role: { select: { code: true } },
                customerProfile: {
                    select: {
                        id: true,
                        identityType: true,
                        identityNumber: true,
                        phoneNumber: true,
                        emergencyContact: true,
                        guarantor: true,
                        photoUrl: true,
                    },
                },
                bookings: {
                    orderBy: { createdAt: "desc" },
                    select: {
                        id: true,
                        bookingCode: true,
                        startDate: true,
                        endDate: true,
                        totalPrice: true,
                        status: true,
                        vehicle: { select: { name: true } },
                    },
                },
            },
        });

        if (!row) return null;

        return {
            id: row.id,
            name: row.name,
            email: row.email,
            role: row.role?.code ?? "CUSTOMER",
            isActive: row.isActive,
            emailVerified: row.emailVerified ? row.emailVerified.toISOString() : null,
            createdAt: row.createdAt.toISOString(),
            customerProfile: row.customerProfile
                ? {
                      id: row.customerProfile.id,
                      identityType: row.customerProfile.identityType,
                      identityNumber: row.customerProfile.identityNumber,
                      phoneNumber: row.customerProfile.phoneNumber,
                      emergencyContact: row.customerProfile.emergencyContact,
                      guarantor: row.customerProfile.guarantor,
                      hasDocument: Boolean(row.customerProfile.photoUrl),
                      documentEndpoint: row.customerProfile.photoUrl
                          ? `/api/files/${row.customerProfile.id}`
                          : null,
                  }
                : null,
            bookings: row.bookings.map((booking) => ({
                id: booking.id,
                bookingCode: booking.bookingCode,
                vehicleName: booking.vehicle.name,
                startDate: booking.startDate.toISOString(),
                endDate: booking.endDate.toISOString(),
                totalPrice: Number(booking.totalPrice),
                status: booking.status,
            })),
        };
    }

    async update(
        id: string,
        payload: { isActive?: boolean; role?: AppRole }
    ): Promise<{
        updated: AdminUserListItem;
        previousRole: string;
        previousActive: boolean;
    } | null> {
        const existing = await prisma.user.findFirst({
            where: { id },
            select: {
                id: true,
                isActive: true,
                role: { select: { code: true } },
            },
        });

        if (!existing) return null;

        let roleIdUpdate: string | undefined;
        if (payload.role) {
            const targetRole = await prisma.role.upsert({
                where: { code: payload.role },
                create: {
                    code: payload.role,
                    name: payload.role === "ADMIN" ? "Administrator" : "Customer",
                },
                update: {},
            });
            roleIdUpdate = targetRole.id;
        }

        const updated = await prisma.user.update({
            where: { id },
            data: {
                ...(payload.isActive !== undefined ? { isActive: payload.isActive } : {}),
                ...(roleIdUpdate ? { roleId: roleIdUpdate } : {}),
            },
            select: {
                id: true,
                name: true,
                email: true,
                isActive: true,
                emailVerified: true,
                createdAt: true,
                role: { select: { code: true } },
            },
        });

        return {
            updated: {
                id: updated.id,
                name: updated.name,
                email: updated.email,
                role: updated.role?.code ?? "CUSTOMER",
                isActive: updated.isActive,
                emailVerified: updated.emailVerified ? updated.emailVerified.toISOString() : null,
                createdAt: updated.createdAt.toISOString(),
            },
            previousRole: existing.role?.code ?? "CUSTOMER",
            previousActive: existing.isActive,
        };
    }
}
