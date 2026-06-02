//Files: src/shared/storage/dto/UploadResponseDTO.ts

/* =========================================================
 UPLOAD FILE
 ========================================================= */

export interface UploadFileResponseDTO {
    url: string;
}

/* =========================================================
 DELETE FILE
 ========================================================= */

export interface DeleteFileResponseDTO {
    success: boolean;
    message: string;
}
