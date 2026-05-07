// File: src/sections/contact/molecules/ContactForm.tsx

"use client";

import { useState } from "react";

import Link from "next/link";

import {
    FaEnvelope,
    FaPhone,
    FaUser,
} from "react-icons/fa";

import Button from "@/shared/component/Button";

import Checkbox from "@/shared/component/Checkbox";

import TextField from "@/shared/component/TextField";

import TextAreaField from "@/shared/component/TextAreaField";

import FormControl from "@/shared/component/Form/FormControl";

/* =========================================================
 COMPONENT
========================================================= */

export default function ContactForm() {
    const [
        agreement,
        setAgreement,
    ] = useState(false);

    return (
        <form className="space-y-6">
            {/* =====================================
             NAME
            ===================================== */}

            <div className="flex flex-col gap-5 md:flex-row">
                <TextField
                    name="firstName"
                    label="Nama Depan"
                    placeholder="Masukkan nama depan"
                    leftIcon={FaUser}
                    variant="outlined"
                    size="lg"
                />

                <TextField
                    name="lastName"
                    label="Nama Belakang"
                    placeholder="Masukkan nama belakang"
                    leftIcon={FaUser}
                    variant="outlined"
                    size="lg"
                />
            </div>

            {/* =====================================
             EMAIL
            ===================================== */}

            <TextField
                name="email"
                type="email"
                label="Alamat Email"
                placeholder="email@domain.com"
                leftIcon={FaEnvelope}
                variant="outlined"
                size="lg"
                helperText="Gunakan email aktif agar kami dapat menghubungi Anda"
            />

            {/* =====================================
             PHONE
            ===================================== */}

            <TextField
                name="phone"
                type="tel"
                label="Nomor Telepon"
                placeholder="Masukkan nomor telepon"
                leftIcon={FaPhone}
                variant="outlined"
                size="lg"
            />

            {/* =====================================
             MESSAGE
            ===================================== */}

            <TextAreaField
                name="message"
                label="Pesan Anda"
                placeholder="Tulis pesan Anda di sini..."
                helperText="Jelaskan kebutuhan atau pertanyaan Anda secara detail"
                variant="outlined"
                size="lg"
                rows={6}
                maxLengthValue={500}
                showCounter
            />

            {/* =====================================
             AGREEMENT
            ===================================== */}

            <FormControl>
                <div className="flex items-start gap-3 text-sm text-gray-700">
                    <Checkbox
                        checked={agreement}
                        onChange={(e) =>
                            setAgreement(
                                e.target.checked,
                            )
                        }
                        className="mt-1"
                    />

                    <span>
                        Saya setuju dengan{" "}

                        <Link
                            href="/term"
                            className="font-medium text-indigo-600 transition hover:underline"
                        >
                            Syarat Layanan
                        </Link>

                        {" "}dan{" "}

                        <Link
                            href="/privacy"
                            className="font-medium text-indigo-600 transition hover:underline"
                        >
                            Kebijakan Privasi
                        </Link>
                    </span>
                </div>
            </FormControl>

            {/* =====================================
             SUBMIT BUTTON
            ===================================== */}

            <Button
                type="submit"
                size="lg"
                color="primary"
                variant="filled"
                className="px-8"
            >
                Kirim Pesan
            </Button>
        </form>
    );
}