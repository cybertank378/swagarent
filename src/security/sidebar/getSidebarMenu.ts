// Files: src/security/sidebar/getSidebarMenu.ts

import {
    FiActivity,
    FiCalendar,
    FiHome,
    FiImage,
    FiList,
    FiMapPin,
    FiSettings,
    FiShield,
    FiTruck,
    FiUser,
    FiUsers,
} from "react-icons/fi";

import type { AppRole } from "@/security/rbacConfig";
import type { SidebarMenuItem } from "@/shared-ui/layout/sidebar/RecursiveSidebarItem";

const ADMIN_MENU: readonly SidebarMenuItem[] = [
    {
        id: "overview",
        label: "Ringkasan",
        href: "/dashboard",
        icon: FiHome,
        exact: true,
        section: "Utama",
    },
    {
        id: "bookings",
        label: "Booking",
        href: "/dashboard/bookings",
        icon: FiCalendar,
        section: "Operasional",
    },
    {
        id: "vehicles",
        label: "Armada Kendaraan",
        href: "/dashboard/vehicles",
        icon: FiTruck,
        section: "Operasional",
    },
    {
        id: "heroes",
        label: "Hero Carousel",
        href: "/dashboard/heroes",
        icon: FiImage,
        section: "Konten Situs",
    },
    {
        id: "destinations",
        label: "Destinasi",
        href: "/dashboard/destinations",
        icon: FiMapPin,
        section: "Konten Situs",
    },
    {
        id: "users",
        label: "Pengguna",
        href: "/dashboard/users",
        icon: FiUsers,
        section: "Akses & Sistem",
    },
    {
        id: "roles",
        label: "Role & Permission",
        href: "/dashboard/roles",
        icon: FiShield,
        section: "Akses & Sistem",
    },
    {
        id: "menus",
        label: "Menu Navigasi",
        href: "/dashboard/menus",
        icon: FiList,
        section: "Akses & Sistem",
    },
    {
        id: "audit-logs",
        label: "Log Audit",
        href: "/dashboard/audit-logs",
        icon: FiActivity,
        section: "Akses & Sistem",
    },
    {
        id: "settings",
        label: "Pengaturan",
        href: "/dashboard/settings",
        icon: FiSettings,
        section: "Akses & Sistem",
    },
];

const CUSTOMER_MENU: readonly SidebarMenuItem[] = [
    {
        id: "dashboard",
        label: "Ringkasan",
        href: "/dashboard",
        icon: FiHome,
        exact: true,
        section: "Utama",
    },
    {
        id: "my-bookings",
        label: "Booking Saya",
        href: "/dashboard/bookings",
        icon: FiCalendar,
        section: "Utama",
    },
    {
        id: "profile",
        label: "Profil & Dokumen",
        href: "/dashboard/profile",
        icon: FiUser,
        section: "Akun",
    },
];

export function getSidebarMenu(role: AppRole): readonly SidebarMenuItem[] {
    if (role === "ADMIN") {
        return ADMIN_MENU;
    }

    return CUSTOMER_MENU;
}
