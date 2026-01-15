export interface IToken {
    country: string;
    createdAt: Date;
    exp: number;
    iat: number;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    phone: string;
    profileImage: string;
    role: string;
    status: string;
    sub: string;
    updatedAt: Date;
    email: string;
    _id: string;
}

export interface ILoginResponse {
    accessToken: string;
}

export interface IChangePassRes {
    message: string;
}
