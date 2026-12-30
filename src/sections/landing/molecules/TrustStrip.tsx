// Files: src/sections/landing/molecules/TrustStrip.tsx

import { FiClock, FiShield, FiTool } from "react-icons/fi";

const TRUST_ITEMS = [
    {
        title: "Asuransi All-Risk",
        description: "Perlindungan menyeluruh di setiap kilometer perjalanan Anda.",
        icon: FiShield,
    },
    {
        title: "Dukungan Darurat 24/7",
        description: "Tim operasional siap membantu penggantian unit & koordinasi kapan saja.",
        icon: FiClock,
    },
    {
        title: "Unit Terawat & Bersih",
        description: "Sanitasi kabin penuh dan inspeksi mesin sebelum serah terima.",
        icon: FiTool,
    },
] as const;

export default function TrustStrip() {
    return (
        <section
            aria-label="Keunggulan layanan Swagarent"
            className="mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-6 lg:px-8"
        >
            <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-3">
                {TRUST_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                        <div key={item.title} className="flex items-start gap-3.5">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-alabaster text-obsidian">
                                <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div>
                                <h3 className="font-display text-sm font-bold text-obsidian">
                                    {item.title}
                                </h3>
                                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
