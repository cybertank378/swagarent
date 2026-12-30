// Files: src/shared-ui/components/GoogleAnalyticsProvider.tsx

import { GoogleAnalytics } from "@next/third-parties/google";

interface GoogleAnalyticsProviderProps {
    gaId?: string;
}

export default function GoogleAnalyticsProvider({ gaId }: GoogleAnalyticsProviderProps) {
    const id = gaId?.trim();
    if (!id) {
        return null;
    }

    return <GoogleAnalytics gaId={id} />;
}
