import React, { JSX } from "react";

export default function Heading({
                                    children,
                                    level = 1,
                                    className = "",
                                }: {
    children: React.ReactNode;
    level?: 1 | 2 | 3;
    className?: string;
}) {
    const Tag = `h${level}` as keyof JSX.IntrinsicElements;

    const baseClass =
        level === 1
            ? "text-4xl md:text-5xl font-bold text-gray-900 text-center"
            : level === 2
                ? "text-2xl md:text-3xl font-semibold text-gray-900 text-center"
                : "text-xl font-medium text-gray-800 text-center";

    return (
        <Tag className={`${baseClass} ${className}`}>
            {children}
        </Tag>
    );
}
