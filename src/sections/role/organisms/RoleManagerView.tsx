// Files: src/sections/role/organisms/RoleManagerView.tsx
"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiEdit2, FiKey, FiPlus, FiShield, FiTrash2, FiX } from "react-icons/fi";

import type { PermissionResponseDTO, RoleResponseDTO } from "@/modules/role/domain/dto/RoleDTO";
import {
    CreatePermissionSchema,
    CreateRoleSchema,
    UpdatePermissionSchema,
    UpdateRoleSchema,
} from "@/modules/role/infrastructure/validators/RoleValidator";
import { useRoleApi } from "@/modules/role/presentation/hooks/useRoleApi";
import { CustomToast } from "@/shared-ui/components/CustomToast";

const INPUT_CLASS =
    "min-h-[42px] w-full rounded-xl border border-slate-200 bg-alabaster px-3 py-2 text-sm text-obsidian outline-none focus:border-obsidian focus:bg-white";

type TabMode = "roles" | "permissions";

export function RoleManagerView() {
    const api = useRoleApi();
    const findAllRolesRef = useRef(api.findAllRoles);
    const findAllPermissionsRef = useRef(api.findAllPermissions);
    findAllRolesRef.current = api.findAllRoles;
    findAllPermissionsRef.current = api.findAllPermissions;

    const [activeTab, setActiveTab] = useState<TabMode>("roles");
    const [roles, setRoles] = useState<RoleResponseDTO[]>([]);
    const [permissions, setPermissions] = useState<PermissionResponseDTO[]>([]);
    const [loadingList, setLoadingList] = useState(true);

    // Role form state
    const [roleFormOpen, setRoleFormOpen] = useState(false);
    const [editingRoleId, setEditingRoleId] = useState<string | null>(null);
    const [roleCode, setRoleCode] = useState("");
    const [roleName, setRoleName] = useState("");
    const [roleDesc, setRoleDesc] = useState("");
    const [selectedPermIds, setSelectedPermIds] = useState<string[]>([]);
    const [roleErrors, setRoleErrors] = useState<Record<string, string>>({});

    // Permission form state
    const [permFormOpen, setPermFormOpen] = useState(false);
    const [editingPermId, setEditingPermId] = useState<string | null>(null);
    const [permCode, setPermCode] = useState("");
    const [permName, setPermName] = useState("");
    const [permDesc, setPermDesc] = useState("");
    const [permErrors, setPermErrors] = useState<Record<string, string>>({});

    const reload = async () => {
        setLoadingList(true);
        try {
            const [r, p] = await Promise.all([
                findAllRolesRef.current(),
                findAllPermissionsRef.current(),
            ]);
            setRoles(r);
            setPermissions(p);
        } catch (err: unknown) {
            toast.custom(() => (
                <CustomToast
                    message={err instanceof Error ? err.message : "Gagal memuat data role"}
                    type="error"
                />
            ));
        } finally {
            setLoadingList(false);
        }
    };

    useEffect(() => {
        let active = true;
        const load = async () => {
            try {
                const [r, p] = await Promise.all([
                    findAllRolesRef.current(),
                    findAllPermissionsRef.current(),
                ]);
                if (active) {
                    setRoles(r);
                    setPermissions(p);
                }
            } catch {
                // handled via empty state
            } finally {
                if (active) setLoadingList(false);
            }
        };
        void load();
        return () => {
            active = false;
        };
    }, []);

    const openCreateRole = () => {
        setEditingRoleId(null);
        setRoleCode("");
        setRoleName("");
        setRoleDesc("");
        setSelectedPermIds([]);
        setRoleErrors({});
        setRoleFormOpen(true);
    };

    const openEditRole = (role: RoleResponseDTO) => {
        setEditingRoleId(role.id);
        setRoleCode(role.code);
        setRoleName(role.name);
        setRoleDesc(role.description ?? "");
        setSelectedPermIds(role.permissionIds);
        setRoleErrors({});
        setRoleFormOpen(true);
    };

    const togglePermId = (id: string) => {
        setSelectedPermIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const handleRoleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (editingRoleId) {
            const parsed = UpdateRoleSchema.safeParse({
                name: roleName,
                description: roleDesc || null,
                permissionIds: selectedPermIds,
            });
            if (!parsed.success) {
                const next: Record<string, string> = {};
                for (const issue of parsed.error.issues) {
                    const key = String(issue.path[0] ?? "");
                    if (key && !next[key]) next[key] = issue.message;
                }
                setRoleErrors(next);
                return;
            }
            setRoleErrors({});
            try {
                await api.updateRole(editingRoleId, parsed.data);
                toast.custom(() => (
                    <CustomToast message="Role berhasil diperbarui" type="success" />
                ));
                setRoleFormOpen(false);
                await reload();
            } catch (err: unknown) {
                toast.custom(() => (
                    <CustomToast
                        message={err instanceof Error ? err.message : "Gagal memperbarui role"}
                        type="error"
                    />
                ));
            }
            return;
        }

        const parsed = CreateRoleSchema.safeParse({
            code: roleCode.toUpperCase(),
            name: roleName,
            description: roleDesc || null,
            permissionIds: selectedPermIds,
        });
        if (!parsed.success) {
            const next: Record<string, string> = {};
            for (const issue of parsed.error.issues) {
                const key = String(issue.path[0] ?? "");
                if (key && !next[key]) next[key] = issue.message;
            }
            setRoleErrors(next);
            return;
        }
        setRoleErrors({});
        try {
            await api.createRole(parsed.data);
            toast.custom(() => <CustomToast message="Role berhasil ditambahkan" type="success" />);
            setRoleFormOpen(false);
            await reload();
        } catch (err: unknown) {
            toast.custom(() => (
                <CustomToast
                    message={err instanceof Error ? err.message : "Gagal menambah role"}
                    type="error"
                />
            ));
        }
    };

    const handleDeleteRole = async (role: RoleResponseDTO) => {
        if (!window.confirm(`Hapus role "${role.code}"?`)) return;
        try {
            await api.deleteRole(role.id);
            toast.custom(() => <CustomToast message="Role berhasil dihapus" type="success" />);
            await reload();
        } catch (err: unknown) {
            toast.custom(() => (
                <CustomToast
                    message={err instanceof Error ? err.message : "Gagal menghapus role"}
                    type="error"
                />
            ));
        }
    };

    const openCreatePerm = () => {
        setEditingPermId(null);
        setPermCode("");
        setPermName("");
        setPermDesc("");
        setPermErrors({});
        setPermFormOpen(true);
    };

    const openEditPerm = (perm: PermissionResponseDTO) => {
        setEditingPermId(perm.id);
        setPermCode(perm.code);
        setPermName(perm.name);
        setPermDesc(perm.description ?? "");
        setPermErrors({});
        setPermFormOpen(true);
    };

    const handlePermSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (editingPermId) {
            const parsed = UpdatePermissionSchema.safeParse({
                name: permName,
                description: permDesc || null,
            });
            if (!parsed.success) {
                const next: Record<string, string> = {};
                for (const issue of parsed.error.issues) {
                    const key = String(issue.path[0] ?? "");
                    if (key && !next[key]) next[key] = issue.message;
                }
                setPermErrors(next);
                return;
            }
            setPermErrors({});
            try {
                await api.updatePermission(editingPermId, parsed.data);
                toast.custom(() => (
                    <CustomToast message="Permission berhasil diperbarui" type="success" />
                ));
                setPermFormOpen(false);
                await reload();
            } catch (err: unknown) {
                toast.custom(() => (
                    <CustomToast
                        message={
                            err instanceof Error ? err.message : "Gagal memperbarui permission"
                        }
                        type="error"
                    />
                ));
            }
            return;
        }

        const parsed = CreatePermissionSchema.safeParse({
            code: permCode,
            name: permName,
            description: permDesc || null,
        });
        if (!parsed.success) {
            const next: Record<string, string> = {};
            for (const issue of parsed.error.issues) {
                const key = String(issue.path[0] ?? "");
                if (key && !next[key]) next[key] = issue.message;
            }
            setPermErrors(next);
            return;
        }
        setPermErrors({});
        try {
            await api.createPermission(parsed.data);
            toast.custom(() => (
                <CustomToast message="Permission berhasil ditambahkan" type="success" />
            ));
            setPermFormOpen(false);
            await reload();
        } catch (err: unknown) {
            toast.custom(() => (
                <CustomToast
                    message={err instanceof Error ? err.message : "Gagal menambah permission"}
                    type="error"
                />
            ));
        }
    };

    const handleDeletePerm = async (perm: PermissionResponseDTO) => {
        if (!window.confirm(`Hapus permission "${perm.code}"?`)) return;
        try {
            await api.deletePermission(perm.id);
            toast.custom(() => (
                <CustomToast message="Permission berhasil dihapus" type="success" />
            ));
            await reload();
        } catch (err: unknown) {
            toast.custom(() => (
                <CustomToast
                    message={err instanceof Error ? err.message : "Gagal menghapus permission"}
                    type="error"
                />
            ));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                    <h1 className="font-display text-2xl font-extrabold text-obsidian">
                        Manajemen Role & Permission
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Kelola peran pengguna dan hak akses granular dari database. Role sistem
                        ADMIN dan CUSTOMER dilindungi dari penghapusan.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={activeTab === "roles" ? openCreateRole : openCreatePerm}
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl bg-amberaccent px-4 font-display text-sm font-bold text-white transition-colors hover:bg-amberhover"
                >
                    <FiPlus className="h-4 w-4" aria-hidden="true" />
                    {activeTab === "roles" ? "Tambah Role" : "Tambah Permission"}
                </button>
            </div>

            <div className="flex gap-2 border-b border-slate-200">
                <button
                    type="button"
                    onClick={() => setActiveTab("roles")}
                    className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
                        activeTab === "roles"
                            ? "border-amberaccent text-obsidian"
                            : "border-transparent text-slate-500 hover:text-obsidian"
                    }`}
                >
                    <FiShield className="h-4 w-4" aria-hidden="true" />
                    Roles ({roles.length})
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab("permissions")}
                    className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
                        activeTab === "permissions"
                            ? "border-amberaccent text-obsidian"
                            : "border-transparent text-slate-500 hover:text-obsidian"
                    }`}
                >
                    <FiKey className="h-4 w-4" aria-hidden="true" />
                    Permissions ({permissions.length})
                </button>
            </div>

            {activeTab === "roles" && roleFormOpen && (
                <form
                    onSubmit={handleRoleSubmit}
                    noValidate
                    className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <h2 className="font-display text-base font-bold text-obsidian">
                            {editingRoleId ? `Edit Role (${roleCode})` : "Tambah Role Baru"}
                        </h2>
                        <button
                            type="button"
                            onClick={() => setRoleFormOpen(false)}
                            aria-label="Tutup form"
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-obsidian"
                        >
                            <FiX className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                            <label
                                htmlFor="role-code"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Kode Role
                            </label>
                            <input
                                id="role-code"
                                value={roleCode}
                                disabled={Boolean(editingRoleId)}
                                onChange={(e) => setRoleCode(e.target.value.toUpperCase())}
                                placeholder="STAFF_OPERASIONAL"
                                className={`${INPUT_CLASS} disabled:opacity-60`}
                            />
                            {roleErrors.code && (
                                <p className="mt-1 text-xs text-red-600">{roleErrors.code}</p>
                            )}
                        </div>
                        <div>
                            <label
                                htmlFor="role-name"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Nama Role
                            </label>
                            <input
                                id="role-name"
                                value={roleName}
                                onChange={(e) => setRoleName(e.target.value)}
                                placeholder="Staff Operasional"
                                className={INPUT_CLASS}
                            />
                            {roleErrors.name && (
                                <p className="mt-1 text-xs text-red-600">{roleErrors.name}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="role-desc"
                            className="mb-1 block text-xs font-semibold text-obsidian"
                        >
                            Deskripsi
                        </label>
                        <input
                            id="role-desc"
                            value={roleDesc}
                            onChange={(e) => setRoleDesc(e.target.value)}
                            placeholder="Mengelola jadwal armada dan konfirmasi reservasi"
                            className={INPUT_CLASS}
                        />
                    </div>

                    <div>
                        <p className="mb-2 text-xs font-semibold text-obsidian">
                            Permission yang Diberikan ({selectedPermIds.length} dipilih)
                        </p>
                        {permissions.length === 0 ? (
                            <p className="rounded-xl border border-dashed border-slate-200 bg-alabaster p-3 text-xs text-slate-500">
                                Belum ada permission di database. Tambahkan terlebih dahulu di tab
                                Permissions.
                            </p>
                        ) : (
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                                {permissions.map((perm) => {
                                    const checked = selectedPermIds.includes(perm.id);
                                    return (
                                        <label
                                            key={perm.id}
                                            className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-xs transition-colors ${
                                                checked
                                                    ? "border-amberaccent bg-amber-50"
                                                    : "border-slate-200 bg-alabaster hover:bg-slate-100"
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={checked}
                                                onChange={() => togglePermId(perm.id)}
                                                className="mt-0.5 accent-amberaccent"
                                            />
                                            <span className="min-w-0">
                                                <span className="block font-mono text-[11px] font-bold text-obsidian">
                                                    {perm.code}
                                                </span>
                                                <span className="block text-slate-600">
                                                    {perm.name}
                                                </span>
                                            </span>
                                        </label>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={() => setRoleFormOpen(false)}
                            className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-obsidian hover:bg-slate-100"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={api.loading}
                            className="min-h-[40px] rounded-xl bg-obsidian px-5 text-sm font-bold text-white hover:bg-slate-800 disabled:opacity-60"
                        >
                            {api.loading
                                ? "Menyimpan..."
                                : editingRoleId
                                  ? "Simpan Perubahan"
                                  : "Buat Role"}
                        </button>
                    </div>
                </form>
            )}

            {activeTab === "permissions" && permFormOpen && (
                <form
                    onSubmit={handlePermSubmit}
                    noValidate
                    className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <h2 className="font-display text-base font-bold text-obsidian">
                            {editingPermId
                                ? `Edit Permission (${permCode})`
                                : "Tambah Permission Baru"}
                        </h2>
                        <button
                            type="button"
                            onClick={() => setPermFormOpen(false)}
                            aria-label="Tutup form"
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-obsidian"
                        >
                            <FiX className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                            <label
                                htmlFor="perm-code"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Kode Permission
                            </label>
                            <input
                                id="perm-code"
                                value={permCode}
                                disabled={Boolean(editingPermId)}
                                onChange={(e) => setPermCode(e.target.value)}
                                placeholder="vehicle:manage"
                                className={`${INPUT_CLASS} font-mono disabled:opacity-60`}
                            />
                            {permErrors.code && (
                                <p className="mt-1 text-xs text-red-600">{permErrors.code}</p>
                            )}
                        </div>
                        <div>
                            <label
                                htmlFor="perm-name"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Nama Permission
                            </label>
                            <input
                                id="perm-name"
                                value={permName}
                                onChange={(e) => setPermName(e.target.value)}
                                placeholder="Kelola Armada Kendaraan"
                                className={INPUT_CLASS}
                            />
                            {permErrors.name && (
                                <p className="mt-1 text-xs text-red-600">{permErrors.name}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="perm-desc"
                            className="mb-1 block text-xs font-semibold text-obsidian"
                        >
                            Deskripsi
                        </label>
                        <input
                            id="perm-desc"
                            value={permDesc}
                            onChange={(e) => setPermDesc(e.target.value)}
                            placeholder="Mengizinkan tambah, edit, dan hapus armada"
                            className={INPUT_CLASS}
                        />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={() => setPermFormOpen(false)}
                            className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-obsidian hover:bg-slate-100"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={api.loading}
                            className="min-h-[40px] rounded-xl bg-obsidian px-5 text-sm font-bold text-white hover:bg-slate-800 disabled:opacity-60"
                        >
                            {api.loading
                                ? "Menyimpan..."
                                : editingPermId
                                  ? "Simpan Perubahan"
                                  : "Buat Permission"}
                        </button>
                    </div>
                </form>
            )}

            {loadingList ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                    Memuat data role & permission...
                </div>
            ) : activeTab === "roles" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {roles.map((role) => {
                        const isSystem = role.code === "ADMIN" || role.code === "CUSTOMER";
                        return (
                            <article
                                key={role.id}
                                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5"
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <span className="inline-flex items-center rounded-md bg-obsidian px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                                            {role.code}
                                        </span>
                                        <h3 className="mt-2 font-display text-base font-bold text-obsidian">
                                            {role.name}
                                        </h3>
                                    </div>
                                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                                        {role.userCount} user
                                    </span>
                                </div>
                                <p className="mt-1.5 text-xs text-slate-600">
                                    {role.description || "Tidak ada deskripsi."}
                                </p>
                                <div className="mt-3 flex flex-wrap gap-1.5">
                                    {role.permissionCodes.length === 0 ? (
                                        <span className="text-[11px] text-slate-400">
                                            Belum ada permission terhubung
                                        </span>
                                    ) : (
                                        role.permissionCodes.slice(0, 6).map((code) => (
                                            <span
                                                key={code}
                                                className="rounded-md border border-slate-200 bg-alabaster px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700"
                                            >
                                                {code}
                                            </span>
                                        ))
                                    )}
                                    {role.permissionCodes.length > 6 && (
                                        <span className="text-[10px] font-semibold text-slate-500">
                                            +{role.permissionCodes.length - 6} lainnya
                                        </span>
                                    )}
                                </div>
                                <div className="mt-auto flex gap-2 border-t border-slate-100 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => openEditRole(role)}
                                        className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-obsidian hover:bg-slate-100"
                                    >
                                        <FiEdit2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        Edit & Hak Akses
                                    </button>
                                    {!isSystem && (
                                        <button
                                            type="button"
                                            onClick={() => void handleDeleteRole(role)}
                                            className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100"
                                        >
                                            <FiTrash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                            Hapus
                                        </button>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            ) : (
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                    {permissions.length === 0 ? (
                        <div className="p-10 text-center text-sm text-slate-500">
                            Belum ada permission tersimpan. Klik &ldquo;Tambah Permission&rdquo;
                            untuk menambahkan.
                        </div>
                    ) : (
                        <table className="w-full min-w-[600px] text-left text-sm">
                            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-600 uppercase">
                                <tr>
                                    <th className="px-4 py-3">Kode</th>
                                    <th className="px-4 py-3">Nama</th>
                                    <th className="px-4 py-3">Deskripsi</th>
                                    <th className="px-4 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {permissions.map((perm) => (
                                    <tr key={perm.id} className="hover:bg-slate-50/70">
                                        <td className="px-4 py-3 font-mono text-xs font-bold text-obsidian">
                                            {perm.code}
                                        </td>
                                        <td className="px-4 py-3 font-medium text-obsidian">
                                            {perm.name}
                                        </td>
                                        <td className="px-4 py-3 text-xs text-slate-600">
                                            {perm.description || "-"}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEditPerm(perm)}
                                                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-obsidian hover:bg-slate-100"
                                                >
                                                    <FiEdit2
                                                        className="h-3.5 w-3.5"
                                                        aria-hidden="true"
                                                    />
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => void handleDeletePerm(perm)}
                                                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                                                >
                                                    <FiTrash2
                                                        className="h-3.5 w-3.5"
                                                        aria-hidden="true"
                                                    />
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
}
