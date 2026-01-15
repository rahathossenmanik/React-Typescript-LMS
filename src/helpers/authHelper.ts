import {jwtDecode} from 'jwt-decode';
import {IToken} from '../interfaces/IToken';

export const preLogin = (token: string | null) => {
    if (!token) {
        return false;
    }
    try {
        const decoded = jwtDecode<IToken>(token);
        const {exp} = decoded;
        if (exp) {
            const now = Date.now() / 1000;
            if (exp >= now) {
                return decoded;
            }
        }
        return false;
    } catch (error) {
        console.log(error);
        return false;
    }
};

export const postLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
};
