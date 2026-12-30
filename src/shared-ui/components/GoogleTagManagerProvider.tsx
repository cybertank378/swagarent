// Files: src/shared-ui/components/GoogleTagManagerProvider.tsx

import { GoogleTagManager } from "@next/third-parties/google";

interface GoogleTagManagerProviderProps {
    gtmId?: string;
}

export default function GoogleTagManagerProvider({ gtmId }: GoogleTagManagerProviderProps) {
    const id = gtmId?.trim();
    if (!id) {
        return null;
    }

    return <GoogleTagManager gtmId={id} />;
}
