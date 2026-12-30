//File: src/shared/ui/component/WhatsAppFloatingButton.tsx

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { sendWhatsAppMessage } from "@/libs/utils/sendWhatsAppMessage";

interface WhatsAppFloatingButtonProps {
    phoneNumber?: string;
}

function normalizeWhatsAppNumber(value?: string): string | undefined {
    if (!value) return undefined;
    const digits = value.replace(/\D/g, "");
    return digits.length > 0 ? digits : undefined;
}

export default function WhatsAppFloatingButton({ phoneNumber }: WhatsAppFloatingButtonProps) {
    const handleClick = () => {
        sendWhatsAppMessage(
            "Halo, saya ingin bertanya tentang layanan Anda.",
            normalizeWhatsAppNumber(phoneNumber)
        );
    };

    return (
        <button
            type="button"
            onClick={handleClick}
            className=" flex items-center justify-center bottom-6 right-6 z-50"
            aria-label="Chat with us on WhatsApp"
        >
            <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                <Image
                    src="/assets/logo/whastapp.png"
                    alt="Chat with us on WhatsApp"
                    width={160}
                    height={160}
                    className="w-[160px] h-auto drop-shadow-lg"
                />
            </motion.div>
        </button>
    );
}
