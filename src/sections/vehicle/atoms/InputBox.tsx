// File: src/sections/vehicle/atomic/InputBox.tsx
"use client";

import { type ReactNode, useId } from "react";

interface InputBoxProps {
    icon: ReactNode;
    label: string;
    value: string;
    onChangeAction: (val: string) => void;
    placeholder?: string;
    type?: string; // tambahkan ini
}

export default function InputBox({
    icon,
    label,
    value,
    onChangeAction,
    placeholder,
    type = "text", // default ke text
}: InputBoxProps) {
    const inputId = useId();

    return (
        <div className="flex flex-col">
            <label htmlFor={inputId} className="text-sm font-semibold mb-1">
                {label}
            </label>
            <div className="flex items-center border rounded-lg px-3 py-2 shadow-sm bg-white">
                <div className="text-gray-500 mr-2">{icon}</div>
                <input
                    id={inputId}
                    type={type}
                    className="flex-1 outline-none text-sm"
                    value={value}
                    onChange={(e) => onChangeAction(e.target.value)}
                    placeholder={placeholder}
                />
            </div>
        </div>
    );
}
