// File: src/components/common/SkeletonCard.tsx
"use client";

interface SkeletonBoxProps {
    className: string;
}

export function SkeletonBox({ className }: SkeletonBoxProps) {
    return (
        <div className={`relative overflow-hidden bg-gray-200 ${className}`}>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
        </div>
    );
}

export function SkeletonCard() {
    return (
        <div className="bg-white rounded-xl shadow border border-gray-200 p-4 flex flex-col">
            <SkeletonBox className="aspect-[4/3] w-full rounded" />
            <div className="mt-4 space-y-2">
                <SkeletonBox className="h-4 w-3/4 rounded" />
                <SkeletonBox className="h-3 w-1/2 rounded" />
                <div className="border-t border-gray-100 my-2" />
                <SkeletonBox className="h-3 w-full rounded" />
                <SkeletonBox className="h-3 w-5/6 rounded" />
                <SkeletonBox className="h-10 w-full rounded mt-4" />
            </div>
        </div>
    );
}

export const shimmerStyle = `
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
.animate-shimmer {
  animation: shimmer 1.5s infinite;
  background-size: 200% 100%;
}`;
