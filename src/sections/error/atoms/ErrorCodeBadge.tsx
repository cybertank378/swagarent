// Files: src/sections/error/atoms/ErrorCodeBadge.tsx

interface ErrorCodeBadgeProps {
    code: string;
    tone?: "obsidian" | "amber" | "danger";
}

const TONE_CLASSES: Record<NonNullable<ErrorCodeBadgeProps["tone"]>, string> = {
    obsidian: "bg-slate-900 text-white",
    amber: "bg-amber-100 text-amber-800 border border-amber-200",
    danger: "bg-red-50 text-red-700 border border-red-200",
};

export function ErrorCodeBadge({ code, tone = "obsidian" }: ErrorCodeBadgeProps) {
    return (
        <span
            className={`inline-flex items-center rounded-md px-3 py-1 text-xs font-bold tracking-wider uppercase ${TONE_CLASSES[tone]}`}
        >
            {code}
        </span>
    );
}
