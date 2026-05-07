//Files: src/shared/storage/dto/UploadRequestDTO.ts

/* =========================================================
 UPLOAD FILE
 ========================================================= */

export interface UploadFileRequestDTO {
    file: File;
    folder: string;
}

/* =========================================================
 DELETE FILE
 ========================================================= */

export interface DeleteFileRequestDTO {
    filepath: string;
}
