// Files: src/sections/menu/organisms/MenuManagerView.tsx
"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiEdit2, FiPlus, FiTrash2, FiX } from "react-icons/fi";

import type { MenuResponseDTO } from "@/modules/menu/domain/dto/MenuDTO";
import {
    CreateMenuSchema,
    UpdateMenuSchema,
} from "@/modules/menu/infrastructure/validators/MenuValidator";
import { useMenuApi } from "@/modules/menu/presentation/hooks/useMenuApi";
import type { PermissionResponseDTO } from "@/modules/role/domain/dto/RoleDTO";
import { useRoleApi } from "@/modules/role/presentation/hooks/useRoleApi";
import { CustomToast } from "@/shared-ui/components/CustomToast";

const INPUT_CLASS =
    "min-h-[42px] w-full rounded-xl border border-slate-200 bg-alabaster px-3 py-2 text-sm text-obsidian outline-none focus:border-obsidian focus:bg-white";

export function MenuManagerView() {
    const menuApi = useMenuApi();
    const roleApi = useRoleApi();
    const findAllMenusRef = useRef(menuApi.findAll);
    const findAllPermissionsRef = useRef(roleApi.findAllPermissions);
    findAllMenusRef.current = menuApi.findAll;
    findAllPermissionsRef.current = roleApi.findAllPermissions;

    const [menus, setMenus] = useState<MenuResponseDTO[]>([]);
    const [permissions, setPermissions] = useState<PermissionResponseDTO[]>([]);
    const [loadingList, setLoadingList] = useState(true);

    const [formOpen, setFormOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [code, setCode] = useState("");
    const [label, setLabel] = useState("");
    const [path, setPath] = useState("/");
    const [icon, setIcon] = useState("");
    const [parentId, setParentId] = useState("");
    const [sortOrder, setSortOrder] = useState(0);
    const [selectedPermIds, setSelectedPermIds] = useState<string[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const reload = async () => {
        setLoadingList(true);
        try {
            const [m, p] = await Promise.all([
                findAllMenusRef.current(),
                findAllPermissionsRef.current(),
            ]);
            setMenus(m);
            setPermissions(p);
        } catch (err: unknown) {
            toast.custom(() => (
                <CustomToast
                    message={err instanceof Error ? err.message : "Gagal memuat daftar menu"}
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
                const [m, p] = await Promise.all([
                    findAllMenusRef.current(),
                    findAllPermissionsRef.current(),
                ]);
                if (active) {
                    setMenus(m);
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

    const openCreate = () => {
        setEditingId(null);
        setCode("");
        setLabel("");
        setPath("/dashboard/");
        setIcon("");
        setParentId("");
        setSortOrder(menus.length + 1);
        setSelectedPermIds([]);
        setErrors({});
        setFormOpen(true);
    };

    const openEdit = (menu: MenuResponseDTO) => {
        setEditingId(menu.id);
        setCode(menu.code);
        setLabel(menu.label);
        setPath(menu.path);
        setIcon(menu.icon ?? "");
        setParentId(menu.parentId ?? "");
        setSortOrder(menu.sortOrder);
        setSelectedPermIds(menu.permissionIds);
        setErrors({});
        setFormOpen(true);
    };

    const togglePermId = (id: string) => {
        setSelectedPermIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (editingId) {
            const parsed = UpdateMenuSchema.safeParse({
                label,
                path,
                icon: icon || null,
                parentId: parentId || null,
                sortOrder,
                permissionIds: selectedPermIds,
            });
            if (!parsed.success) {
                const next: Record<string, string> = {};
                for (const issue of parsed.error.issues) {
                    const key = String(issue.path[0] ?? "");
                    if (key && !next[key]) next[key] = issue.message;
                }
                setErrors(next);
                return;
            }
            setErrors({});
            try {
                await menuApi.update(editingId, parsed.data);
                toast.custom(() => (
                    <CustomToast message="Menu berhasil diperbarui" type="success" />
                ));
                setFormOpen(false);
                await reload();
            } catch (err: unknown) {
                toast.custom(() => (
                    <CustomToast
                        message={err instanceof Error ? err.message : "Gagal memperbarui menu"}
                        type="error"
                    />
                ));
            }
            return;
        }

        const parsed = CreateMenuSchema.safeParse({
            code,
            label,
            path,
            icon: icon || null,
            parentId: parentId || null,
            sortOrder,
            permissionIds: selectedPermIds,
        });
        if (!parsed.success) {
            const next: Record<string, string> = {};
            for (const issue of parsed.error.issues) {
                const key = String(issue.path[0] ?? "");
                if (key && !next[key]) next[key] = issue.message;
            }
            setErrors(next);
            return;
        }
        setErrors({});
        try {
            await menuApi.create(parsed.data);
            toast.custom(() => <CustomToast message="Menu berhasil ditambahkan" type="success" />);
            setFormOpen(false);
            await reload();
        } catch (err: unknown) {
            toast.custom(() => (
                <CustomToast
                    message={err instanceof Error ? err.message : "Gagal menambah menu"}
                    type="error"
                />
            ));
        }
    };

    const handleDelete = async (menu: MenuResponseDTO) => {
        if (!window.confirm(`Hapus menu "${menu.label}"?`)) return;
        try {
            await menuApi.remove(menu.id);
            toast.custom(() => <CustomToast message="Menu berhasil dihapus" type="success" />);
            await reload();
        } catch (err: unknown) {
            toast.custom(() => (
                <CustomToast
                    message={err instanceof Error ? err.message : "Gagal menghapus menu"}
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
                        Manajemen Menu Navigasi
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Kelola master data struktur menu, urutan tampilan, hierarki induk/sub-menu,
                        serta relasi permission.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={openCreate}
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl bg-amberaccent px-4 font-display text-sm font-bold text-white transition-colors hover:bg-amberhover"
                >
                    <FiPlus className="h-4 w-4" aria-hidden="true" />
                    Tambah Menu
                </button>
            </div>

            {formOpen && (
                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <h2 className="font-display text-base font-bold text-obsidian">
                            {editingId ? `Edit Menu (${code})` : "Tambah Menu Baru"}
                        </h2>
                        <button
                            type="button"
                            onClick={() => setFormOpen(false)}
                            aria-label="Tutup form"
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-obsidian"
                        >
                            <FiX className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div>
                            <label
                                htmlFor="menu-code"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Kode Menu
                            </label>
                            <input
                                id="menu-code"
                                value={code}
                                disabled={Boolean(editingId)}
                                onChange={(e) => setCode(e.target.value)}
                                placeholder="dashboard-vehicles"
                                className={`${INPUT_CLASS} font-mono disabled:opacity-60`}
                            />
                            {errors.code && (
                                <p className="mt-1 text-xs text-red-600">{errors.code}</p>
                            )}
                        </div>
                        <div>
                            <label
                                htmlFor="menu-label"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Label Tampilan
                            </label>
                            <input
                                id="menu-label"
                                value={label}
                                onChange={(e) => setLabel(e.target.value)}
                                placeholder="Armada Kendaraan"
                                className={INPUT_CLASS}
                            />
                            {errors.label && (
                                <p className="mt-1 text-xs text-red-600">{errors.label}</p>
                            )}
                        </div>
                        <div>
                            <label
                                htmlFor="menu-path"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Path URL
                            </label>
                            <input
                                id="menu-path"
                                value={path}
                                onChange={(e) => setPath(e.target.value)}
                                placeholder="/dashboard/vehicles"
                                className={`${INPUT_CLASS} font-mono`}
                            />
                            {errors.path && (
                                <p className="mt-1 text-xs text-red-600">{errors.path}</p>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div>
                            <label
                                htmlFor="menu-icon"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Nama Ikon (Opsional)
                            </label>
                            <input
                                id="menu-icon"
                                value={icon}
                                onChange={(e) => setIcon(e.target.value)}
                                placeholder="FiTruck"
                                className={INPUT_CLASS}
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="menu-parent"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Menu Induk (Opsional)
                            </label>
                            <select
                                id="menu-parent"
                                value={parentId}
                                onChange={(e) => setParentId(e.target.value)}
                                className={INPUT_CLASS}
                            >
                                <option value="">— Tanpa Induk (Root) —</option>
                                {menus
                                    .filter((m) => m.id !== editingId)
                                    .map((m) => (
                                        <option key={m.id} value={m.id}>
                                            {m.label} ({m.code})
                                        </option>
                                    ))}
                            </select>
                        </div>
                        <div>
                            <label
                                htmlFor="menu-order"
                                className="mb-1 block text-xs font-semibold text-obsidian"
                            >
                                Urutan (Sort Order)
                            </label>
                            <input
                                id="menu-order"
                                type="number"
                                min={0}
                                value={sortOrder}
                                onChange={(e) => setSortOrder(Number(e.target.value) || 0)}
                                className={INPUT_CLASS}
                            />
                        </div>
                    </div>

                    {permissions.length > 0 && (
                        <div>
                            <p className="mb-2 text-xs font-semibold text-obsidian">
                                Permission Terkait ({selectedPermIds.length} dipilih)
                            </p>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                                {permissions.map((perm) => {
                                    const checked = selectedPermIds.includes(perm.id);
                                    return (
                                        <label
                                            key={perm.id}
                                            className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs ${
                                                checked
                                                    ? "border-amberaccent bg-amber-50"
                                                    : "border-slate-200 bg-alabaster"
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={checked}
                                                onChange={() => togglePermId(perm.id)}
                                                className="accent-amberaccent"
                                            />
                                            <span className="font-mono font-semibold text-obsidian">
                                                {perm.code}
                                            </span>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={() => setFormOpen(false)}
                            className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-obsidian hover:bg-slate-100"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={menuApi.loading}
                            className="min-h-[40px] rounded-xl bg-obsidian px-5 text-sm font-bold text-white hover:bg-slate-800 disabled:opacity-60"
                        >
                            {menuApi.loading
                                ? "Menyimpan..."
                                : editingId
                                  ? "Simpan Perubahan"
                                  : "Buat Menu"}
                        </button>
                    </div>
                </form>
            )}

            {loadingList ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                    Memuat data menu...
                </div>
            ) : menus.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                    <p className="text-sm font-semibold text-obsidian">
                        Belum ada data menu di database
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                        Klik tombol &ldquo;Tambah Menu&rdquo; untuk menambahkan item navigasi
                        pertama.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                    <table className="w-full min-w-[720px] text-left text-sm">
                        <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-600 uppercase">
                            <tr>
                                <th className="px-4 py-3">Urutan</th>
                                <th className="px-4 py-3">Label</th>
                                <th className="px-4 py-3">Kode</th>
                                <th className="px-4 py-3">Path</th>
                                <th className="px-4 py-3">Induk</th>
                                <th className="px-4 py-3">Permission</th>
                                <th className="px-4 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {menus.map((menu) => (
                                <tr key={menu.id} className="hover:bg-slate-50/70">
                                    <td className="px-4 py-3 font-mono text-xs text-slate-600">
                                        {menu.sortOrder}
                                    </td>
                                    <td className="px-4 py-3 font-semibold text-obsidian">
                                        {menu.label}
                                        {menu.icon && (
                                            <span className="ml-2 text-[10px] font-normal text-slate-400">
                                                ({menu.icon})
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-xs text-slate-700">
                                        {menu.code}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-xs text-slate-600">
                                        {menu.path}
                                    </td>
                                    <td className="px-4 py-3 text-xs text-slate-600">
                                        {menu.parentLabel ?? "—"}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex flex-wrap gap-1">
                                            {menu.permissionCodes.length === 0 ? (
                                                <span className="text-xs text-slate-400">—</span>
                                            ) : (
                                                menu.permissionCodes.map((code) => (
                                                    <span
                                                        key={code}
                                                        className="rounded border border-slate-200 bg-alabaster px-1.5 py-0.5 font-mono text-[10px] text-slate-700"
                                                    >
                                                        {code}
                                                    </span>
                                                ))
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={() => openEdit(menu)}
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
                                                onClick={() => void handleDelete(menu)}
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
                </div>
            )}
        </div>
    );
}
