import type { ReactNode } from "react";

interface Props {
    icon: ReactNode;
    text: string;
}

export default function Info({ icon, text }: Props) {
    return (
        <div className="flex items-center justify-center gap-2 px-4 py-2 bg-green-100 text-black rounded-md text-sm font-medium min-h-[50px] min-w-50px]">
            <span className="text-base">{icon}</span>
            <span>{text}</span>
        </div>
    );
}
