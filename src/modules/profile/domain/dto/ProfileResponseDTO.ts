// Files: src/modules/profile/domain/dto/ProfileResponseDTO.ts

export interface CustomerProfileDTO {
    id: string | null;
    userId: string;
    identityType: "KTP" | "SIM" | "PASSPORT" | null;
    identityNumber: string | null;
    phoneNumber: string | null;
    emergencyContact: string | null;
    guarantor: string | null;
    hasDocument: boolean;
    documentEndpoint: string | null;
}

export interface UploadProfileDocumentResponse {
    id: string;
    hasDocument: boolean;
    documentEndpoint: string;
}

export interface ProfileDocumentRecord {
    id: string;
    userId: string;
    photoUrl: string | null;
}
