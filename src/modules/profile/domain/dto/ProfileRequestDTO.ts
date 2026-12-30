// Files: src/modules/profile/domain/dto/ProfileRequestDTO.ts

export interface UpdateProfilePayload {
    identityType?: "KTP" | "SIM" | "PASSPORT";
    identityNumber?: string;
    phoneNumber?: string;
    emergencyContact?: string;
    guarantor?: string;
}
