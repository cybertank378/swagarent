//File: src/shared/ui/component/WhatsAppFloatingButton.tsx

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { sendWhatsAppMessage } from "@/libs/utils/sendWhatsAppMessage";

export default function WhatsAppFloatingButton() {
    const handleClick = () => {
        sendWhatsAppMessage("Halo, saya ingin bertanya tentang layanan Anda.");
    };

    return (
        <button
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
