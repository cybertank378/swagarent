//Files: src/modules/shared/utils/FileUploadHelper.ts

import path from "path";

export class FileUploadHelper {
    static getExtension(fileName: string): string {
        return path.extname(fileName);
    }

    static buildFileName(identity: string, originalName: string): string {
        const ext = FileUploadHelper.getExtension(originalName);
        return `${identity}${ext}`;
    }

    static buildPublicPath(folder: string, fileName: string): string {
        return `/assets/upload/${folder}/${fileName}`;
    }

    static buildAbsoluteFolder(folder: string): string {
        return path.join(process.cwd(), "public", "assets", "upload", folder);
    }

    static buildAbsoluteFilePath(folder: string, fileName: string): string {
        return path.join(process.cwd(), "public", "assets", "upload", folder, fileName);
    }
}
