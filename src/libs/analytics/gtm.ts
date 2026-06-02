// Files: src/libs/analytics/gtm.ts

import { sendGTMEvent } from "@next/third-parties/google";

export const gtm = {
    event(
        event: string,

        payload?: Record<string, unknown>
    ) {
        sendGTMEvent({
            event,

            ...payload,
        });
    },
};
