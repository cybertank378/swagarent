// Files: src/sections/landing/molecules/ContactSection.tsx

import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

export default function ContactSection() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-obsidian px-6 py-10 text-white sm:px-10 sm:py-12">
                <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                    <div className="max-w-2xl">
                        <h2 className="text-2xl font-bold sm:text-3xl">
                            Siap Merencanakan Perjalanan Berikutnya?
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                            Pilih armada yang sesuai kebutuhan Anda atau hubungi tim kami untuk
                            konsultasi rute, jadwal penjemputan, dan kebutuhan perjalanan rombongan.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href="/vehicle"
                            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-amber-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-amber-700"
                        >
                            Pilih Armada Sekarang
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                        >
                            <FaWhatsapp className="h-4 w-4 text-amber-400" aria-hidden="true" />
                            Hubungi Tim Kami
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
