//Files: src/modules/auth/domain/interfaces/JwtInterfaces.ts

export interface JwtPayload {
    sub: string;
    email: string;
    role: string;
}

export interface JwtVerifyResult<T = JwtPayload> {
    payload: T;
}

export interface JwtInterface {
    generateAccessToken(payload: JwtPayload): Promise<string>;

    generateRefreshToken(payload: JwtPayload): Promise<string>;

    verifyAccessToken<T = JwtPayload>(token: string): Promise<JwtVerifyResult<T>>;

    verifyRefreshToken<T = JwtPayload>(token: string): Promise<JwtVerifyResult<T>>;
}
