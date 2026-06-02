//Files: src/core/response/ApiResponse.ts
export class ApiResponse<TData, TMeta = unknown> {
    success: boolean;
    message: string;
    data?: TData;
    meta?: TMeta;

    constructor(params: {
        success: boolean;
        message: string;
        data?: TData;
        meta?: TMeta;
    }) {
        this.success = params.success;
        this.message = params.message;
        this.data = params.data;
        this.meta = params.meta;
    }

    static success<TData, TMeta = unknown>(data: TData, message = "Success", meta?: TMeta) {
        return new ApiResponse<TData, TMeta>({
            success: true,
            message,
            data,
            meta,
        });
    }

    static error(message = "Error") {
        return new ApiResponse<null>({
            success: false,
            message,
        });
    }
}
