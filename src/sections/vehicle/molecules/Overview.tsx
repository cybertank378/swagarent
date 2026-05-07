// File: src/sections/detail/molecules/Overview.tsx
import Title from "@/sections/vehicle/atomic/Title";

export default function Overview({ overview }: { overview: string }) {
    return (
        <div className="space-y-4">
            <Title>Gambaran Umum</Title>
            <article className="text-base text-neutral-800 leading-relaxed">
                {overview}
            </article>
        </div>
    );
}
