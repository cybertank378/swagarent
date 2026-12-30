// Files: src/modules/users/domain/dto/UsersResponseDTO.ts

export interface AdminUserListItem {
    id: string;
    name: string;
    email: string;
    role: string;
    isActive: boolean;
    emailVerified: string | null;
    createdAt: string;
}

export interface AdminUserDetail extends AdminUserListItem {
    customerProfile: {
        id: string;
        identityType: string | null;
        identityNumber: string | null;
        phoneNumber: string | null;
        emergencyContact: string | null;
        guarantor: string | null;
        hasDocument: boolean;
        documentEndpoint: string | null;
    } | null;
    bookings: {
        id: string;
        bookingCode: string;
        vehicleName: string;
        startDate: string;
        endDate: string;
        totalPrice: number;
        status: string;
    }[];
}
