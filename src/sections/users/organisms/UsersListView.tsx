// Files: src/sections/users/organisms/UsersListView.tsx

"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiCheckCircle, FiClock, FiEye, FiSearch } from "react-icons/fi";

import type { AdminUserListItem } from "@/modules/users/domain/dto/UsersResponseDTO";
import { useUsersApi } from "@/modules/users/presentation/hooks/useUsersApi";
import type { AppRole } from "@/security/rbacConfig";
import Button from "@/shared-ui/components/Button";
import Card from "@/shared-ui/components/Card";
import { CustomToast } from "@/shared-ui/components/CustomToast";
import TextField from "@/shared-ui/components/TextField";

export function UsersListView() {
    const api = useUsersApi();
    const apiRef = useRef(api);
    apiRef.current = api;

    const [users, setUsers] = useState<ReadonlyArray<AdminUserListItem>>([]);
    const [roleFilter, setRoleFilter] = useState<"ALL" | AppRole>("ALL");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    const loadUsers = useCallback(async (role: "ALL" | AppRole, keyword: string) => {
        setLoading(true);
        try {
            const data = await apiRef.current.list({
                role: role === "ALL" ? undefined : role,
                search: keyword.trim() || undefined,
            });
            setUsers(data);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal memuat daftar pengguna";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadUsers(roleFilter, search);
    }, [loadUsers, roleFilter, search]);

    const handlePatchUser = async (
        userId: string,
        payload: { role?: AppRole; isActive?: boolean },
        successMessage: string
    ) => {
        setUpdatingId(userId);
        try {
            await api.update(userId, payload);
            toast.custom(() => <CustomToast message={successMessage} />);
            await loadUsers(roleFilter, search);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal memperbarui pengguna";
            toast.custom(() => <CustomToast message={msg} type="error" />);
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                    Manajemen Pengguna
                </h1>
                <p className="mt-1 text-sm text-gray-600">
                    Kelola peran (`ADMIN` / `CUSTOMER`), status akun, dan verifikasi email. Setiap
                    perubahan dicatat di audit log.
                </p>
            </div>

            <Card className="border border-gray-200 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="flex-1">
                        <TextField
                            id="users-search"
                            placeholder="Cari nama atau email pengguna..."
                            leftIcon={FiSearch}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <select
                        aria-label="Filter peran pengguna"
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value as "ALL" | AppRole)}
                        className="h-11 rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 sm:w-44"
                    >
                        <option value="ALL">Semua Peran</option>
                        <option value="ADMIN">ADMIN</option>
                        <option value="CUSTOMER">CUSTOMER</option>
                    </select>
                </div>
            </Card>

            <Card className="border border-gray-200 p-0">
                {loading ? (
                    <div className="px-6 py-12 text-center text-sm text-gray-500">
                        Memuat daftar pengguna...
                    </div>
                ) : users.length === 0 ? (
                    <div className="px-6 py-12 text-center text-sm text-gray-500">
                        Tidak ada pengguna yang sesuai dengan filter.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[760px] text-left text-sm">
                            <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-600">
                                <tr>
                                    <th className="px-5 py-3">Pengguna</th>
                                    <th className="px-5 py-3">Peran</th>
                                    <th className="px-5 py-3">Verifikasi Email</th>
                                    <th className="px-5 py-3">Status Akun</th>
                                    <th className="px-5 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {users.map((user) => {
                                    const isBusy = updatingId === user.id;

                                    return (
                                        <tr key={user.id} className="hover:bg-gray-50">
                                            <td className="px-5 py-3.5">
                                                <p className="font-medium text-gray-900">
                                                    {user.name}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {user.email}
                                                </p>
                                            </td>
                                            <td className="px-5 py-3.5">
                                                <select
                                                    aria-label={`Ubah peran ${user.email}`}
                                                    value={user.role}
                                                    disabled={isBusy}
                                                    onChange={(e) =>
                                                        void handlePatchUser(
                                                            user.id,
                                                            { role: e.target.value as AppRole },
                                                            `Peran ${user.email} diubah ke ${e.target.value}`
                                                        )
                                                    }
                                                    className="h-9 rounded-lg border border-gray-300 bg-white px-2 text-xs font-medium text-gray-800"
                                                >
                                                    <option value="ADMIN">ADMIN</option>
                                                    <option value="CUSTOMER">CUSTOMER</option>
                                                </select>
                                            </td>
                                            <td className="px-5 py-3.5">
                                                {user.emailVerified ? (
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                                                        <FiCheckCircle size={12} /> Terverifikasi
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                                                        <FiClock size={12} /> Belum
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-5 py-3.5">
                                                <button
                                                    type="button"
                                                    disabled={isBusy}
                                                    onClick={() =>
                                                        void handlePatchUser(
                                                            user.id,
                                                            { isActive: !user.isActive },
                                                            user.isActive
                                                                ? "Akun dinonaktifkan"
                                                                : "Akun diaktifkan"
                                                        )
                                                    }
                                                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${
                                                        user.isActive
                                                            ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                                                            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                                    }`}
                                                >
                                                    {user.isActive ? "Aktif" : "Nonaktif"}
                                                </button>
                                            </td>
                                            <td className="px-5 py-3.5 text-right">
                                                <Link href={`/dashboard/users/${user.id}`}>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        leftIcon={FiEye}
                                                    >
                                                        Detail
                                                    </Button>
                                                </Link>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>
        </div>
    );
}
