// Files: src/sections/landing/molecules/AdvantagesSection.tsx

import Link from "next/link";
import { FiCalendar, FiCheckCircle, FiShield, FiUserCheck } from "react-icons/fi";

export default function AdvantagesSection() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                    <h2 className="text-2xl font-bold text-obsidian sm:text-3xl">
                        Dirancang untuk Perjalanan yang Terencana
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 sm:text-base">
                        Setiap pemesanan mengutamakan kepastian jadwal, rincian biaya yang jelas,
                        dan unit yang siap digunakan.
                    </p>
                </div>
                <Link
                    href="/vehicle"
                    className="inline-flex min-h-[44px] w-fit items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-obsidian transition-colors hover:bg-slate-100"
                >
                    Lihat Semua Armada
                </Link>
            </div>

            {/* Editorial Bento Grid (asymmetric proportions matching content weight) */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                {/* Featured card */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-obsidian p-6 text-white sm:p-8 md:col-span-7">
                    <div>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-600 text-white">
                            <FiCalendar className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="mt-5 text-xl font-bold sm:text-2xl">
                            Validasi Jadwal Otomatis di Server
                        </h3>
                        <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                            Sistem memeriksa bentrok tanggal sebelum reservasi tersimpan sehingga
                            ketersediaan armada lebih akurat dan minim miskomunikasi saat hari
                            keberangkatan.
                        </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-slate-200">
                        <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5">
                            Cek tanggal langsung
                        </span>
                        <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5">
                            Kode booking unik
                        </span>
                        <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5">
                            Konfirmasi WhatsApp
                        </span>
                    </div>
                </div>

                {/* Right stacked cards */}
                <div className="grid grid-cols-1 gap-4 md:col-span-5">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <div className="flex items-start gap-4">
                            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                                <FiCheckCircle className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div>
                                <h3 className="text-base font-bold text-obsidian">
                                    Tarif Transparan Tanpa Biaya Tersembunyi
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                                    Estimasi total dihitung berdasarkan durasi hari serta pilihan
                                    layanan lepas kunci atau dengan supir.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <div className="flex items-start gap-4">
                            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-obsidian">
                                <FiUserCheck className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div>
                                <h3 className="text-base font-bold text-obsidian">
                                    Fleksibel: Lepas Kunci atau Dengan Supir
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                                    Cocok untuk kebutuhan mobilitas pribadi, penjemputan tamu
                                    kantor, hingga perjalanan luar kota bersama keluarga.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom wide subtle strip */}
                <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-100/80 p-6 sm:flex-row sm:items-center md:col-span-12">
                    <div className="flex items-start gap-3.5 sm:items-center">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-obsidian shadow-xs">
                            <FiShield className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                            <h3 className="text-sm font-bold text-obsidian sm:text-base">
                                Verifikasi Dokumen Pelanggan Terlindungi
                            </h3>
                            <p className="text-sm text-slate-600">
                                Berkas KTP/SIM disimpan pada jalur privat dan hanya dapat diakses
                                oleh pemilik akun atau admin berwenang.
                            </p>
                        </div>
                    </div>
                    <Link
                        href="/register"
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-obsidian px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                    >
                        Buat Akun Pelanggan
                    </Link>
                </div>
            </div>
        </section>
    );
}
