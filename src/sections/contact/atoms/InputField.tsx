// File: ./src/sections/contact/atomic/InputField.tsx
import type { InputHTMLAttributes } from "react";

export default function InputField(props: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            {...props}
            className="w-full px-4 py-2 border border-neutral-900 rounded-md text-sm text-neutral-900 placeholder:text-neutral-500"
        />
    );
}
