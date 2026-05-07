//File: src/sections/destination/atomic/Button.tsx
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    label: string;
    className?: string;
}

export default function Button({ label, className, ...rest }: ButtonProps) {
    return (
        <button
            className={`px-4 py-2 rounded-md font-medium transition ${className}`}
            {...rest}
        >
            {label}
        </button>
    );
}
