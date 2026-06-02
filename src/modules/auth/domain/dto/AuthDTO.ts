//Files: src/modules/auth/domain/dto/AuthDTO.ts

export interface LoginDto {
    email: string;
    password: string;
}

export interface RegisterDto {
    name: string;
    email: string;
    password: string;
}

export interface ForgotPasswordDto {
    email: string;
}

export interface ResetPasswordDto {
    token: string;
    password: string;
    confirmPassword: string;
}

export interface ChangePasswordDto {
    userId: string;
    oldPassword: string;
    newPassword: string;
    confirmPassword: string;
}
