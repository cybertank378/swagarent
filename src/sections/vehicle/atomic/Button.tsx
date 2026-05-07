'use client';

import { ReactNode, MouseEvent } from "react";
import { FaSpinner } from "react-icons/fa";

type ButtonProps = {
    label: ReactNode;
    className?: string;
    onClickAction?: (e: MouseEvent<HTMLButtonElement>) => void;
    isLoading?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
    type?: "button" | "submit" | "reset";
};

export default function Button({
                                   label,
                                   className = "",
                                   onClickAction,
                                   isLoading = false,
                                   disabled = false,
                                   fullWidth = false,
                                   type = "button"
                               }: ButtonProps) {
    return (
        <button
            type={type}
            onClick={onClickAction}
            disabled={disabled || isLoading}
            className={`
                inline-flex items-center justify-center px-4 py-2 rounded-md font-medium text-sm transition-colors
                ${disabled || isLoading ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'}
                ${fullWidth ? 'w-full' : ''}
                ${className}
            `}
        >
            {isLoading && <FaSpinner className="animate-spin mr-2" />}
            {label}
        </button>
    );
}
