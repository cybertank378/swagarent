//File: src/libs/utils/sendWhatsAppMessage.ts

export function sendWhatsAppMessage(message: string, phoneNumber = "6285281029678") {
    if (!message || typeof window === "undefined") {
        console.warn("WhatsApp message invalid or window undefined");
        return;
    }

    const encodedMessage = encodeURIComponent(message.trim());
    const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    console.log("Opening WhatsApp:", url); // Debug
    window.open(url, "_blank", "noopener,noreferrer");
}


