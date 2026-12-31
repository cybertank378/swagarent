// Files: src/shared-ui/components/PwaRegister.tsx
"use client";

import { useEffect } from "react";

export function PwaRegister() {
    useEffect(() => {
        if (typeof window === "undefined") return;
        if (!("serviceWorker" in navigator)) return;
        if (process.env.NODE_ENV !== "production") return;

        navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
            // Silent fail: browser without SW support or local HTTP
        });
    }, []);

    return null;
}
