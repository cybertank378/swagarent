//Files: src/shared/component/GoogleAnalyticsProvider.tsx

import { GoogleAnalytics } from "@next/third-parties/google";
import { GA_ID } from "@/libs/analytics/gtm.config";

export default function GoogleAnalyticsProvider() {
    if (!GA_ID) {
        return null;
    }

    return <GoogleAnalytics gaId={GA_ID} />;
}
