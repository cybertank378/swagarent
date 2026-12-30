// Files: src/sections/error/molecules/ErrorStateCard.tsx

import Link from "next/link";
import type { ReactNode } from "react";

import { ErrorCodeBadge } from "@/sections/error/atoms/ErrorCodeBadge";

export interface ErrorActionLink {
    label: string;
    href: string;
}

interface ErrorStateCardProps {
    code: string;
    tone?: "obsidian" | "amber" | "danger";
    icon: ReactNode;
    title: string;
    description: string;
    hint?: string;
    extra?: ReactNode;
    primaryAction?: ErrorActionLink;
    primaryButton?: ReactNode;
    secondaryAction?: ErrorActionLink;
    secondaryButton?: ReactNode;
    illustration?: ReactNode;
}

export function ErrorStateCard({
    code,
    tone = "obsidian",
    icon,
    title,
    description,
    hint,
    extra,
    primaryAction,
    primaryButton,
    secondaryAction,
    secondaryButton,
    illustration,
}: ErrorStateCardProps) {
    return (
        <main className="flex min-h-screen items-center justify-center bg-alabaster px-4 py-12 text-obsidian sm:px-6 lg:px-8">
            <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-12">
                {/* Left Content */}
                <div className="flex flex-col justify-center p-6 sm:p-10 md:col-span-7">
                    <div className="flex items-center gap-3">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-obsidian">
                            {icon}
                        </span>
                        <ErrorCodeBadge code={code} tone={tone} />
                    </div>

                    <h1 className="mt-5 text-2xl font-bold leading-tight text-obsidian sm:text-3xl">
                        {title}
                    </h1>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {description}
                    </p>

                    {hint && (
                        <p className="mt-3 rounded-xl border border-slate-200 bg-alabaster px-4 py-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {hint}
                        </p>
                    )}

                    {extra && <div className="mt-5">{extra}</div>}

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                        {primaryButton}
                        {primaryAction && (
                            <Link
                                href={primaryAction.href}
                                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-amber-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                            >
                                {primaryAction.label}
                            </Link>
                        )}
                        {secondaryButton}
                        {secondaryAction && (
                            <Link
                                href={secondaryAction.href}
                                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-obsidian transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                            >
                                {secondaryAction.label}
                            </Link>
                        )}
                    </div>
                </div>

                {/* Right Editorial Visual */}
                <div className="relative flex items-center justify-center border-t border-slate-200 bg-obsidian p-8 text-white md:col-span-5 md:border-t-0 md:border-l">
                    {illustration ? (
                        illustration
                    ) : (
                        <div className="text-center">
                            <p className="font-display text-6xl font-extrabold tracking-tight text-amber-500 sm:text-7xl">
                                {code.replace(/\D/g, "") || "!"}
                            </p>
                            <p className="mt-2 text-xs font-medium tracking-wider text-slate-300 uppercase">
                                Swaga Rent
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
