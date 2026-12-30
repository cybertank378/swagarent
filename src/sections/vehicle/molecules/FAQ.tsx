// File: src/sections/detail/molecules/FAQ.tsx
import Title from "@/sections/vehicle/atoms/Title";

interface FAQItem {
    question: string;
    answer: string;
}

interface Props {
    items: FAQItem[];
}

export default function FAQ({ items }: Props) {
    return (
        <div>
            <Title>Pertanyaan Umum</Title>
            <div className="space-y-3 p-4 border rounded-lg">
                {items.map((faq) => (
                    <div key={`${faq.question}-${faq.answer}`}>
                        <p className="font-bold text-md text-neutral-800 ">{faq.question}</p>
                        <p className="text-md text-neutral-600">{faq.answer}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
