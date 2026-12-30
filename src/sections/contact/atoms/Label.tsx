//File : src/sections/contact/atomic/Label.tsx
import type { ReactNode } from "react";

export default function Label({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
    return (
        <label htmlFor={htmlFor} className="block mb-1 text-sm font-medium text-neutral-800">
            {children}
        </label>
    );
}
