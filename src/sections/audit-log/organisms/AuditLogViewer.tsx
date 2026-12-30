// Files: src/sections/audit-log/organisms/AuditLogViewer.tsx
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiEye, FiSearch, FiX } from "react-icons/fi";

import type { AuditLogResponseDTO } from "@/modules/audit-log/domain/dto/AuditLogDTO";
import { useAuditLogApi } from "@/modules/audit-log/presentation/hooks/useAuditLogApi";

const INPUT_CLASS =
    "min-h-[40px] rounded-xl border border-slate-200 bg-alabaster px-3 py-2 text-sm text-obsidian outline-none focus:border-obsidian focus:bg-white";

export function AuditLogViewer() {
    const api = useAuditLogApi();
    const findPaginatedRef = useRef(api.findPaginated);
    findPaginatedRef.current = api.findPaginated;

    const [logs, setLogs] = useState<AuditLogResponseDTO[]>([]);
    const [modules, setModules] = useState<string[]>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");
    const [moduleFilter, setModuleFilter] = useState("");
    const [loadingList, setLoadingList] = useState(true);
    const [selectedLog, setSelectedLog] = useState<AuditLogResponseDTO | null>(null);

    const loadLogs = useCallback(async (nextPage: number, q: string, mod: string) => {
        setLoadingList(true);
        try {
            const res = await findPaginatedRef.current({
                page: nextPage,
                limit: 20,
                search: q || undefined,
                module: mod || undefined,
            });
            setLogs(res.data);
            setModules(res.modules);
            setPage(res.meta.page);
            setTotalPages(res.meta.totalPages);
            setTotal(res.meta.total);
        } catch {
            setLogs([]);
        } finally {
            setLoadingList(false);
        }
    }, []);

    useEffect(() => {
        void loadLogs(1, "", "");
    }, [loadLogs]);

    const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        void loadLogs(1, search, moduleFilter);
    };

    const formatDateTime = (iso: string) => {
        try {
            return new Intl.DateTimeFormat("id-ID", {
                dateStyle: "medium",
                timeStyle: "short",
            }).format(new Date(iso));
        } catch {
            return iso;
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="font-display text-2xl font-extrabold text-obsidian">
                    Log Audit & Aktivitas Sistem
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                    Pantau seluruh mutasi penting dan aktivitas keamanan administrator secara
                    kronologis ({total} catatan).
                </p>
            </div>

            <form
                onSubmit={handleSearch}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
            >
                <div className="relative flex-1">
                    <FiSearch
                        className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                    />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari aksi, modul, ID entitas, atau nama/email pengguna..."
                        className={`${INPUT_CLASS} w-full pl-9`}
                    />
                </div>
                <select
                    value={moduleFilter}
                    onChange={(e) => {
                        const nextMod = e.target.value;
                        setModuleFilter(nextMod);
                        void loadLogs(1, search, nextMod);
                    }}
                    className={`${INPUT_CLASS} sm:w-48`}
                >
                    <option value="">Semua Modul</option>
                    {modules.map((mod) => (
                        <option key={mod} value={mod}>
                            {mod}
                        </option>
                    ))}
                </select>
                <button
                    type="submit"
                    className="min-h-[40px] rounded-xl bg-obsidian px-5 text-sm font-bold text-white hover:bg-slate-800"
                >
                    Filter
                </button>
            </form>

            {selectedLog && (
                <div className="space-y-3 rounded-2xl border border-amberaccent/40 bg-white p-5 shadow-sm">
                    <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
                        <div>
                            <span className="rounded-md bg-obsidian px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                                {selectedLog.action}
                            </span>
                            <p className="mt-1 text-xs text-slate-500">
                                Modul:{" "}
                                <strong className="text-obsidian">{selectedLog.module}</strong> ·
                                Entitas: {selectedLog.entityId ?? "-"} · IP:{" "}
                                {selectedLog.ipAddress ?? "-"}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setSelectedLog(null)}
                            aria-label="Tutup detail log"
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-obsidian"
                        >
                            <FiX className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                            <p className="mb-1 text-xs font-semibold text-slate-600">Data Lama</p>
                            <pre className="max-h-56 overflow-auto rounded-xl bg-alabaster p-3 font-mono text-[11px] text-obsidian">
                                {selectedLog.oldData
                                    ? JSON.stringify(selectedLog.oldData, null, 2)
                                    : "—"}
                            </pre>
                        </div>
                        <div>
                            <p className="mb-1 text-xs font-semibold text-slate-600">Data Baru</p>
                            <pre className="max-h-56 overflow-auto rounded-xl bg-alabaster p-3 font-mono text-[11px] text-obsidian">
                                {selectedLog.newData
                                    ? JSON.stringify(selectedLog.newData, null, 2)
                                    : "—"}
                            </pre>
                        </div>
                    </div>
                    {selectedLog.userAgent && (
                        <p className="truncate font-mono text-[11px] text-slate-400">
                            User-Agent: {selectedLog.userAgent}
                        </p>
                    )}
                </div>
            )}

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                {loadingList ? (
                    <div className="p-10 text-center text-sm text-slate-500">
                        Memuat log audit...
                    </div>
                ) : logs.length === 0 ? (
                    <div className="p-10 text-center text-sm text-slate-500">
                        Tidak ada catatan log audit yang cocok.
                    </div>
                ) : (
                    <table className="w-full min-w-[760px] text-left text-sm">
                        <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-600 uppercase">
                            <tr>
                                <th className="px-4 py-3">Waktu</th>
                                <th className="px-4 py-3">Pengguna</th>
                                <th className="px-4 py-3">Modul</th>
                                <th className="px-4 py-3">Aksi</th>
                                <th className="px-4 py-3">IP</th>
                                <th className="px-4 py-3 text-right">Detail</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {logs.map((log) => (
                                <tr key={log.id} className="hover:bg-slate-50/70">
                                    <td className="px-4 py-3 text-xs whitespace-nowrap text-slate-600">
                                        {formatDateTime(log.createdAt)}
                                    </td>
                                    <td className="px-4 py-3">
                                        <p className="text-xs font-semibold text-obsidian">
                                            {log.userName ?? "Sistem / Anonim"}
                                        </p>
                                        {log.userEmail && (
                                            <p className="text-[11px] text-slate-500">
                                                {log.userEmail}
                                            </p>
                                        )}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                                            {log.module}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 font-mono text-xs font-bold text-obsidian">
                                        {log.action}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-[11px] text-slate-500">
                                        {log.ipAddress ?? "—"}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedLog(log)}
                                            className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-obsidian hover:bg-slate-100"
                                        >
                                            <FiEye className="h-3.5 w-3.5" aria-hidden="true" />
                                            Lihat
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {totalPages > 1 && (
                <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>
                        Halaman <strong className="text-obsidian">{page}</strong> dari{" "}
                        <strong className="text-obsidian">{totalPages}</strong>
                    </span>
                    <div className="flex gap-2">
                        <button
                            type="button"
                            disabled={page <= 1 || loadingList}
                            onClick={() => void loadLogs(page - 1, search, moduleFilter)}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 font-semibold text-obsidian hover:bg-slate-100 disabled:opacity-50"
                        >
                            <FiChevronLeft className="h-4 w-4" aria-hidden="true" />
                            Sebelumnya
                        </button>
                        <button
                            type="button"
                            disabled={page >= totalPages || loadingList}
                            onClick={() => void loadLogs(page + 1, search, moduleFilter)}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 font-semibold text-obsidian hover:bg-slate-100 disabled:opacity-50"
                        >
                            Berikutnya
                            <FiChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
