// Files: src/sections/landing/molecules/ContactSection.tsx

import Link from "next/link";
import {
    FiArrowRight,
    FiClock,
    FiInstagram,
    FiMail,
    FiMapPin,
    FiMessageCircle,
    FiPhone,
} from "react-icons/fi";

import { COMPANY } from "@/libs/company/company.config";
import type { SiteSettingDTO } from "@/modules/settings/domain/dto/SiteSettingDTO";

interface ContactSectionProps {
    siteSetting: SiteSettingDTO;
}

export default function ContactSection({ siteSetting }: ContactSectionProps) {
    const waDigits = siteSetting.whatsapp.replace(/\D/g, "");
    const waHref = waDigits
        ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
              `Halo Admin ${siteSetting.companyName}, saya ingin bertanya mengenai layanan sewa kendaraan.`
          )}`
        : "/contact";

    return (
        <section
            id="contact-section"
            className="mx-auto max-w-7xl px-4 py-12 pb-16 sm:px-6 lg:px-8"
        >
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <span className="text-xs font-bold tracking-wider text-amberaccent uppercase">
                        Hubungi Kami
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-extrabold text-obsidian sm:text-3xl">
                        Siap Membantu Perjalanan Anda
                    </h2>
                </div>

                <Link
                    href="/contact"
                    className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-obsidian transition-colors hover:text-amberaccent"
                >
                    Kirim pesan lewat formulir
                    <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* LEFT: CONTACT CARD (Obsidian) */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-obsidian p-6 text-white sm:p-8 lg:col-span-5">
                    <div>
                        <h3 className="font-display text-xl font-extrabold text-white">
                            {siteSetting.companyName}
                        </h3>
                        <p className="mt-1 text-sm text-slate-400">
                            Konsultasi jadwal armada, penjemputan bandara, atau paket wisata.
                        </p>

                        <ul className="mt-6 space-y-4 text-sm text-slate-300">
                            <li className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amberaccent/15 text-amberaccent">
                                    <FiPhone className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-xs font-semibold text-slate-400">
                                        Telepon / WhatsApp
                                    </p>
                                    <p className="font-semibold text-white">
                                        {siteSetting.whatsapp || siteSetting.phone}
                                    </p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amberaccent/15 text-amberaccent">
                                    <FiMail className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                    <p className="text-xs font-semibold text-slate-400">Email</p>
                                    <p className="break-all font-semibold text-white">
                                        {siteSetting.email}
                                    </p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amberaccent/15 text-amberaccent">
                                    <FiClock className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-xs font-semibold text-slate-400">
                                        Jam Operasional
                                    </p>
                                    <p className="font-semibold text-amberaccent">
                                        {siteSetting.operatingHours}
                                    </p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amberaccent/15 text-amberaccent">
                                    <FiMapPin className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-xs font-semibold text-slate-400">
                                        Alamat Kantor
                                    </p>
                                    <p className="leading-relaxed text-white">
                                        {siteSetting.address}
                                        {siteSetting.city || siteSetting.province
                                            ? `, ${[siteSetting.city, siteSetting.province]
                                                  .filter(Boolean)
                                                  .join(", ")}`
                                            : ""}
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                        <a
                            href={waHref}
                            target={waDigits ? "_blank" : undefined}
                            rel={waDigits ? "noopener noreferrer" : undefined}
                            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl bg-amberaccent px-4 font-display text-sm font-bold text-white transition-colors hover:bg-amberhover"
                        >
                            <FiMessageCircle className="h-4 w-4" aria-hidden="true" />
                            Chat WhatsApp
                        </a>
                        <a
                            href={COMPANY.socialMedia.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram Swaga Rent"
                            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/70 px-4 text-sm font-semibold text-white transition-colors hover:border-amberaccent hover:text-amberaccent"
                        >
                            <FiInstagram className="h-4 w-4" aria-hidden="true" />
                            Instagram
                        </a>
                    </div>
                </div>

                {/* RIGHT: MAP EMBED */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-7">
                    <iframe
                        title={`Lokasi ${siteSetting.companyName}`}
                        src={COMPANY.mapEmbedUrl}
                        className="h-[340px] w-full border-0 lg:h-full lg:min-h-[380px]"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
        </section>
    );
}
