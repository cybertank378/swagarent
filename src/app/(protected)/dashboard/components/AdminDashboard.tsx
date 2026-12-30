// Files: src/app/(protected)/dashboard/components/AdminDashboard.tsx

import Link from "next/link";
import type { IconType } from "react-icons";
import { FiCalendar, FiMapPin, FiPlus, FiTruck, FiUsers } from "react-icons/fi";

import { AdminOverviewInteractive } from "@/app/(protected)/dashboard/components/AdminOverviewInteractive";
import { BookingRepository } from "@/modules/booking/infrastructure/repo/BookingRepository";
import { getDestinations } from "@/modules/destination/presentation/server/getDestinations";
import { getVehicles } from "@/modules/vehicle/presentation/server/getVehicles";

interface MetricCardProps {
    label: string;
    value: number;
    hint: string;
    href: string;
    icon: IconType;
    accent?: boolean;
}

function MetricCard({ label, value, hint, href, icon: Icon, accent = false }: MetricCardProps) {
    return (
        <Link
            href={href}
            className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-obsidian"
        >
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                        {label}
                    </p>
                    <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-obsidian tabular-nums">
                        {value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{hint}</p>
                </div>
                <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        accent
                            ? "bg-amberaccent text-white"
                            : "border border-slate-200 bg-alabaster text-obsidian group-hover:bg-obsidian group-hover:text-white"
                    }`}
                >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
            </div>
        </Link>
    );
}

interface RecentBookingSummary {
    id: string;
    customerName: string;
    vehicleName: string;
    status: string;
    totalPrice: number;
}

async function getBookingSummary(): Promise<{
    totalIncoming: number;
    recent: RecentBookingSummary[];
}> {
    try {
        const bookingRepo = new BookingRepository();
        return await bookingRepo.getDashboardSummary();
    } catch {
        return { totalIncoming: 0, recent: [] };
    }
}

export async function AdminDashboard() {
    const [vehicles, destinations, bookingSummary] = await Promise.all([
        getVehicles(),
        getDestinations(),
        getBookingSummary(),
    ]);

    const activeVehicles = vehicles.filter((v) => v.isActive).length;
    const statusBreakdown = [
        {
            key: "AVAILABLE",
            label: "Tersedia",
            count: vehicles.filter((v) => v.status === "AVAILABLE").length,
            barClass: "bg-emerald-500",
        },
        {
            key: "RENTED",
            label: "Sedang Disewa",
            count: vehicles.filter((v) => v.status === "RENTED").length,
            barClass: "bg-amberaccent",
        },
        {
            key: "MAINTENANCE",
            label: "Perawatan",
            count: vehicles.filter((v) => v.status === "MAINTENANCE").length,
            barClass: "bg-slate-600",
        },
        {
            key: "INACTIVE",
            label: "Nonaktif",
            count: vehicles.filter((v) => v.status === "INACTIVE").length,
            barClass: "bg-red-400",
        },
    ];

    const fleetPreview = vehicles.slice(0, 6).map((v) => ({
        id: v.id,
        slug: v.slug,
        name: v.name,
        imageBanner: v.imageBanner,
        status: v.status,
        transmission: v.transmission,
        seats: v.seats,
        pricePerDay: v.pricePerDay,
        isActive: v.isActive,
    }));

    return (
        <div className="space-y-6">
            {/* Editorial Obsidian Banner */}
            <section className="overflow-hidden rounded-2xl border border-slate-800 bg-obsidian px-6 py-7 text-white sm:px-8">
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                    <div>
                        <span className="inline-block rounded-md border border-amberaccent/40 bg-amberaccent/15 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-amberaccent uppercase">
                            Operasional Swagarent
                        </span>
                        <h1 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                            Ringkasan Administrator
                        </h1>
                        <p className="mt-1.5 max-w-xl text-sm text-slate-300">
                            Pantau ketersediaan armada, paket destinasi aktif, dan reservasi masuk
                            langsung dari database.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                            href="/dashboard/vehicles/create"
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-amberaccent px-4 font-display text-xs font-bold text-white transition-colors hover:bg-amberhover sm:text-sm"
                        >
                            <FiPlus className="h-4 w-4" aria-hidden="true" />
                            Tambah Armada
                        </Link>
                        <Link
                            href="/dashboard/bookings"
                            className="inline-flex min-h-[42px] items-center rounded-xl border border-white/20 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:text-sm"
                        >
                            Kelola Booking
                        </Link>
                    </div>
                </div>
            </section>

            {/* Real Metrics Grid */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                    label="Armada Aktif"
                    value={activeVehicles}
                    hint={`Dari ${vehicles.length} unit terdaftar`}
                    href="/dashboard/vehicles"
                    icon={FiTruck}
                />
                <MetricCard
                    label="Booking Masuk"
                    value={bookingSummary.totalIncoming}
                    hint="PENDING, CONFIRMED, ONGOING"
                    href="/dashboard/bookings"
                    icon={FiCalendar}
                    accent
                />
                <MetricCard
                    label="Paket Destinasi"
                    value={destinations.length}
                    hint="Tayang di halaman publik"
                    href="/dashboard/destinations"
                    icon={FiMapPin}
                />
                <MetricCard
                    label="Total Unit"
                    value={vehicles.length}
                    hint="Seluruh kategori kendaraan"
                    href="/dashboard/users"
                    icon={FiUsers}
                />
            </section>

            {/* Interactive Tabbed Overview + Fleet Distribution */}
            <AdminOverviewInteractive
                recentBookings={bookingSummary.recent}
                fleetPreview={fleetPreview}
                statusBreakdown={statusBreakdown}
                totalVehicles={vehicles.length}
            />
        </div>
    );
}
