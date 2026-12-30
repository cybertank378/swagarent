// File: src/sections/detail/molecules/Included.tsx
import Title from "@/sections/vehicle/atoms/Title";

interface Props {
    items: string[];
}

export default function Terms({ items }: Props) {
    return (
        <div>
            <Title>Syarat Dan Ketentuan</Title>
            <ul className="text-base text-neutral-600 list-disc pl-5 space-y-1">
                {items.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </div>
    );
}
