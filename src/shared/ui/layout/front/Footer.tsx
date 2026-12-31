// Files: src/shared/ui/layout/front/Footer.tsx

import Image from "next/image";
import Link from "next/link";
import { FiInstagram } from "react-icons/fi";

import { COMPANY } from "@/libs/company/company.config";
import type { SiteSettingDTO } from "@/modules/settings/domain/dto/SiteSettingDTO";

interface FooterProps {
    siteSetting?: SiteSettingDTO;
}

export default function Footer({ siteSetting }: FooterProps) {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-slate-800 bg-obsidian pb-20 text-slate-300 md:pb-0">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
                    {/* Brand & Operational Info */}
                    <div className="md:col-span-5">
                        <Link href="/" className="inline-flex items-center">
                            <Image
                                src="/assets/logo/logo-footer.png"
                                alt={siteSetting?.companyName ?? "Swaga Rent"}
                                width={132}
                                height={42}
                                className="h-9 w-auto object-contain"
                            />
                        </Link>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                            Layanan rental mobil untuk kebutuhan bisnis, perjalanan keluarga, dan
                            wisata di Jabodetabek serta kota besar lainnya.
                        </p>
                        {siteSetting && (
                            <div className="mt-5 space-y-1 text-sm text-slate-400">
                                {siteSetting.address && <p>{siteSetting.address}</p>}
                                {(siteSetting.city || siteSetting.province) && (
                                    <p>
                                        {[siteSetting.city, siteSetting.province]
                                            .filter(Boolean)
                                            .join(", ")}
                                    </p>
                                )}
                                {siteSetting.operatingHours && (
                                    <p className="text-amber-400">{siteSetting.operatingHours}</p>
                                )}
                            </div>
                        )}
                        <div className="mt-5">
                            <a
                                href={COMPANY.socialMedia.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram Swaga Rent"
                                className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/70 px-3.5 text-xs font-semibold text-slate-200 transition-colors hover:border-amberaccent hover:bg-amberaccent hover:text-white"
                            >
                                <FiInstagram className="h-4 w-4" aria-hidden="true" />
                                @swagarent2025
                            </a>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="md:col-span-3">
                        <h2 className="text-xs font-semibold tracking-wider text-slate-100 uppercase">
                            Navigasi
                        </h2>
                        <ul className="mt-4 space-y-2.5 text-sm">
                            <li>
                                <Link
                                    href="/"
                                    className="text-slate-400 transition-colors hover:text-amber-400"
                                >
                                    Beranda
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/vehicle"
                                    className="text-slate-400 transition-colors hover:text-amber-400"
                                >
                                    Armada
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/destination"
                                    className="text-slate-400 transition-colors hover:text-amber-400"
                                >
                                    Destinasi
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="text-slate-400 transition-colors hover:text-amber-400"
                                >
                                    Kontak
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Akun */}
                    <div className="md:col-span-4">
                        <h2 className="text-xs font-semibold tracking-wider text-slate-100 uppercase">
                            Akun Pelanggan
                        </h2>
                        <ul className="mt-4 space-y-2.5 text-sm">
                            <li>
                                <Link
                                    href="/login"
                                    className="text-slate-400 transition-colors hover:text-amber-400"
                                >
                                    Masuk ke Akun
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/register"
                                    className="text-slate-400 transition-colors hover:text-amber-400"
                                >
                                    Daftar Akun Baru
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/forgot-password"
                                    className="text-slate-400 transition-colors hover:text-amber-400"
                                >
                                    Bantuan Kata Sandi
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
                    <p>
                        &copy; {currentYear} {siteSetting?.companyName ?? "Swaga Rent"}. Hak cipta
                        dilindungi.
                    </p>
                    <p>Tarif transparan, jadwal terverifikasi.</p>
                </div>
            </div>
        </footer>
    );
}
