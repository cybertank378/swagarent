// File: src/sections/detail/molecules/Excluded.tsx
import Title from "@/sections/vehicle/atoms/Title";

interface Props {
    items: string[];
}

export default function Excluded({ items }: Props) {
    return (
        <div>
            <Title>Harga Belum Termasuk</Title>
            <ul className="text-base text-neutral-600 list-disc pl-5 space-y-1">
                {items.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </div>
    );
}
