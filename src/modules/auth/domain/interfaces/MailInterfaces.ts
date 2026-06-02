//Files: src/modules/auth/domain/interfaces/MailInterfaces.ts

export interface SendResetPasswordMailDTO {
    email: string;
    token: string;
}

export interface SendVerificationMailDTO {
    email: string;
    token: string;
}

export interface MailInterface {
    sendResetPasswordMail(dto: SendResetPasswordMailDTO): Promise<void>;

    sendVerificationMail(dto: SendVerificationMailDTO): Promise<void>;
}
