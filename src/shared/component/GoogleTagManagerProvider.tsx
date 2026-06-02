//Files: src/shared/component/GoogleTagManagerProvider.tsx

import { GoogleTagManager } from "@next/third-parties/google";

import { GTM_ID } from "@/libs/analytics/gtm.config";

export default function GoogleTagManagerProvider() {
    if (!GTM_ID) {
        return null;
    }

    return <GoogleTagManager gtmId={GTM_ID} />;
}
