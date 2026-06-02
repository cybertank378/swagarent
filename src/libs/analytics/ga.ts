//Files: src/libs/analytics/ga.ts

import { GA_ID } from "@/libs/analytics/gtm.config";

declare global {
    interface Window {
        gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
    }
}

export const ga = {
    event(
        event: string,

        payload?: Record<string, unknown>
    ) {
        if (typeof window === "undefined" || !window.gtag || !GA_ID) {
            return;
        }

        window.gtag("event", event, payload);
    },
};
