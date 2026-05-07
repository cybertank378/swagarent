//Files: src/shared/storage/interfaces/StorageInterface.ts

export interface StorageInterface {
    upload(
        file: File,
        folder: string,
    ): Promise<string>;

    delete(
        filepath: string,
    ): Promise<void>;
}