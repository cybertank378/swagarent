// Files: src/app/global-error.tsx
"use client";

import ServerErrorSection from "@/sections/error/pages/ServerErrorSection";

interface GlobalErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
    return (
        <html lang="id">
            <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
                <ServerErrorSection error={error} reset={reset} />
            </body>
        </html>
    );
}
