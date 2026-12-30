// Files: src/shared/storage/__tests__/R2StorageService.test.ts

import { describe, expect, it } from "vitest";

import {
    isPrivateStorageKey,
    R2StorageService,
} from "@/shared/storage/application/services/R2StorageService";

function createTestService(): R2StorageService {
    return new R2StorageService({
        endpoint: "https://example-account.r2.cloudflarestorage.com",
        accessKeyId: "test-access-key",
        secretAccessKey: "test-secret-key",
        bucketName: "test-bucket",
        publicUrl: "https://cdn.example.com",
        maxFileSizeBytes: 1024 * 1024, // 1 MB for test
    });
}

describe("R2StorageService validation", () => {
    it("rejects unsupported MIME types", async () => {
        const service = createTestService();
        const pdfFile = new File(["%PDF-1.4"], "doc.pdf", { type: "application/pdf" });

        await expect(service.upload(pdfFile, "vehicles")).rejects.toThrow(
            /Format file tidak didukung/
        );
    });

    it("rejects empty files", async () => {
        const service = createTestService();
        const emptyFile = new File([], "empty.png", { type: "image/png" });

        await expect(service.upload(emptyFile, "vehicles")).rejects.toThrow(/kosong/i);
    });

    it("rejects files exceeding max file size", async () => {
        const service = createTestService();
        const oversizedBytes = new Uint8Array(1024 * 1024 + 10);
        const bigFile = new File([oversizedBytes], "large.webp", { type: "image/webp" });

        await expect(service.upload(bigFile, "vehicles")).rejects.toThrow(
            /melebihi batas maksimal/
        );
    });

    it("correctly identifies private KYC keys vs public prefixes", () => {
        expect(isPrivateStorageKey("private/kyc/abc.jpg")).toBe(true);
        expect(isPrivateStorageKey("/private/kyc/abc.jpg")).toBe(true);
        expect(isPrivateStorageKey("vehicles/abc.jpg")).toBe(false);
        expect(isPrivateStorageKey("destinations/abc.webp")).toBe(false);
    });
});
