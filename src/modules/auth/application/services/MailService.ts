//Files: src/modules/auth/application/services/MailService.ts

import nodemailer from "nodemailer";

import type {
    MailInterface,
    SendResetPasswordMailDTO,
    SendVerificationMailDTO,
} from "../../domain/interfaces/MailInterfaces";

export class MailService implements MailInterface {
    private readonly transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,

        port: Number(process.env.SMTP_PORT),

        secure: false,

        auth: {
            user: process.env.SMTP_USER,

            pass: process.env.SMTP_PASS,
        },
    });

    async sendResetPasswordMail(dto: SendResetPasswordMailDTO): Promise<void> {
        const url = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${dto.token}`;

        await this.transporter.sendMail({
            to: dto.email,

            subject: "Reset Password",

            html: `
					<h1>Reset Password</h1>
					<p>Click the link below to reset your password.</p>
					<a href="${url}">
						Reset Password
					</a>
				`,
        });
    }

    async sendVerificationMail(dto: SendVerificationMailDTO): Promise<void> {
        const url = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${dto.token}`;

        await this.transporter.sendMail({
            to: dto.email,

            subject: "Verify Email",

            html: `
					<h1>Verify Email</h1>
					<p>Click the link below to verify your email.</p>
					<a href="${url}">
						Verify Email
					</a>
				`,
        });
    }
}
