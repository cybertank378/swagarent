// Files: src/app/error.tsx
"use client";

import ServerErrorSection from "@/sections/error/pages/ServerErrorSection";

interface ErrorPageProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
    return <ServerErrorSection error={error} reset={reset} />;
}
