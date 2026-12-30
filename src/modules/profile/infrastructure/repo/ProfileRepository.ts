// Files: src/modules/profile/infrastructure/repo/ProfileRepository.ts

import { prisma } from "@/libs/prisma";
import type {
    CustomerProfileDTO,
    ProfileDocumentRecord,
} from "@/modules/profile/domain/dto/ProfileResponseDTO";

export class ProfileRepository {
    async findByUserId(userId: string): Promise<CustomerProfileDTO | null> {
        const profile = await prisma.customerProfile.findFirst({
            where: { userId },
        });

        if (!profile) return null;

        return {
            id: profile.id,
            userId: profile.userId,
            identityType: (profile.identityType as CustomerProfileDTO["identityType"]) ?? null,
            identityNumber: profile.identityNumber,
            phoneNumber: profile.phoneNumber,
            emergencyContact: profile.emergencyContact,
            guarantor: profile.guarantor,
            hasDocument: Boolean(profile.photoUrl),
            documentEndpoint: profile.photoUrl ? `/api/files/${profile.id}` : null,
        };
    }

    async findDocumentByIdOrUserId(documentId: string): Promise<ProfileDocumentRecord | null> {
        return prisma.customerProfile.findFirst({
            where: {
                OR: [{ id: documentId }, { userId: documentId }],
            },
            select: {
                id: true,
                userId: true,
                photoUrl: true,
            },
        });
    }

    async upsertProfile(
        userId: string,
        data: {
            identityType?: string;
            identityNumber?: string;
            phoneNumber?: string;
            emergencyContact?: string;
            guarantor?: string;
        }
    ): Promise<CustomerProfileDTO> {
        const profile = await prisma.customerProfile.upsert({
            where: { userId },
            create: {
                userId,
                identityType: data.identityType ?? null,
                identityNumber: data.identityNumber ?? null,
                phoneNumber: data.phoneNumber ?? null,
                emergencyContact: data.emergencyContact ?? null,
                guarantor: data.guarantor ?? null,
            },
            update: {
                ...(data.identityType !== undefined ? { identityType: data.identityType } : {}),
                ...(data.identityNumber !== undefined
                    ? { identityNumber: data.identityNumber }
                    : {}),
                ...(data.phoneNumber !== undefined ? { phoneNumber: data.phoneNumber } : {}),
                ...(data.emergencyContact !== undefined
                    ? { emergencyContact: data.emergencyContact }
                    : {}),
                ...(data.guarantor !== undefined ? { guarantor: data.guarantor } : {}),
            },
        });

        return {
            id: profile.id,
            userId: profile.userId,
            identityType: (profile.identityType as CustomerProfileDTO["identityType"]) ?? null,
            identityNumber: profile.identityNumber,
            phoneNumber: profile.phoneNumber,
            emergencyContact: profile.emergencyContact,
            guarantor: profile.guarantor,
            hasDocument: Boolean(profile.photoUrl),
            documentEndpoint: profile.photoUrl ? `/api/files/${profile.id}` : null,
        };
    }

    async upsertDocument(userId: string, photoUrl: string): Promise<{ id: string }> {
        const profile = await prisma.customerProfile.upsert({
            where: { userId },
            create: {
                userId,
                photoUrl,
            },
            update: {
                photoUrl,
            },
            select: { id: true },
        });

        return profile;
    }
}
