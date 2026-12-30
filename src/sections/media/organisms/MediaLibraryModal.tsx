// Files: src/sections/media/organisms/MediaLibraryModal.tsx

"use client";

import { useState } from "react";

import Button from "@/shared-ui/components/Button";
import TextField from "@/shared-ui/components/TextField";

export interface SelectedMediaAsset {
    url: string;
    alt: string;
}

export interface MediaLibraryModalProps {
    readonly folder?: string;
    readonly onClose: () => void;
    readonly onSelect: (asset: SelectedMediaAsset) => void;
}

export function MediaLibraryModal({ folder, onClose, onSelect }: MediaLibraryModalProps) {
    const [url, setUrl] = useState("");
    const [alt, setAlt] = useState("");

    const handleConfirm = () => {
        const trimmedUrl = url.trim();
        if (!trimmedUrl) return;
        onSelect({ url: trimmedUrl, alt: alt.trim() || "Gambar" });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow-xl">
                <div>
                    <h3 className="text-base font-semibold text-gray-900">Sisipkan Media</h3>
                    {folder && <p className="text-xs text-gray-500">Folder: {folder}</p>}
                </div>

                <TextField
                    label="URL Gambar"
                    placeholder="https://cdn.example.com/gambar.webp"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                />

                <TextField
                    label="Teks Alternatif (Alt)"
                    placeholder="Deskripsi singkat gambar"
                    value={alt}
                    onChange={(e) => setAlt(e.target.value)}
                />

                <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" color="secondary" onClick={onClose}>
                        Batal
                    </Button>
                    <Button onClick={handleConfirm} disabled={!url.trim()}>
                        Sisipkan
                    </Button>
                </div>
            </div>
        </div>
    );
}
