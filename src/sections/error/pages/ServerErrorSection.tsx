// Files: src/sections/error/pages/ServerErrorSection.tsx
"use client";

import { ServerErrorView } from "@/sections/error/organisms/ServerErrorView";

interface ServerErrorSectionProps {
    error?: Error & { digest?: string };
    reset?: () => void;
}

export default function ServerErrorSection({ error, reset }: ServerErrorSectionProps) {
    return <ServerErrorView error={error} reset={reset} />;
}
