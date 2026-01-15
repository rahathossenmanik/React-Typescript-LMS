// General Note: D for Data in Response, P for Payload in Request
import {useState} from 'react';
import {CatchError, useError} from '../contexts/ErrorContext';
import axios, {AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, Method} from 'axios';

const useAPI = () => {
    const {setError} = useError();
    const [isLoading, setIsLoading] = useState<boolean>(false);

    //apply base url for axios
    const API_URL = import.meta.env.VITE_API_BASE_URL;

    const axiosApi: AxiosInstance = axios.create({
        baseURL: API_URL
    });

    // Note: This interceptor currently mimics axios's default behavior.
    // It's in place as a placeholder for future enhancements, such as
    // logging, response transformation, or custom error handling.
    axiosApi.interceptors.response.use(
        response => response,
        error => Promise.reject(error)
    );

    // This interceptor set token globally before each request
    axiosApi.interceptors.request.use(config => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });

    const fetch = async <D>(
        url: string,
        config?: AxiosRequestConfig<D>,
        handleData?: (data: D) => void,
        handleError?: (error: AxiosError<D, D>) => void,
        handleResponse?: (response: AxiosResponse<D, D>) => void
    ): Promise<AxiosResponse<D, D>> => {
        try {
            setIsLoading(true);
            const response = await axiosApi.get<D, AxiosResponse<D, D>, D>(url, config);
            handleData?.(response.data);
            handleResponse?.(response);
            return response;
        } catch (error) {
            handleError?.(error as AxiosError<D, D>);
            setError(error as CatchError);
            return Promise.reject(error);
        } finally {
            setIsLoading(false);
        }
    };

    const call = async <D, P = D>(
        method: Method,
        url: string,
        data?: Partial<P>,
        config?: AxiosRequestConfig<D>,
        handleData?: (data: D) => void,
        handleError?: (error: AxiosError<D, D>) => void,
        handleResponse?: (response: AxiosResponse<D, D>) => void
    ): Promise<D> => {
        try {
            setIsLoading(true);
            const response = await axiosApi({method, url, data, ...config});
            handleData?.(response.data);
            handleResponse?.(response);
            return response.data;
        } catch (error) {
            handleError?.(error as AxiosError<D, D>);
            setError(error as CatchError);
            return Promise.reject(error);
        } finally {
            setIsLoading(false);
        }
    };

    const get = async <D, P = D>(...args: RemoveFirst<Parameters<typeof call<D, P>>>): Promise<D> => {
        return await call<D, P>('GET', ...args);
    };

    const post = async <D, P = D>(...args: RemoveFirst<Parameters<typeof call<D, P>>>): Promise<D> => {
        return await call<D, P>('POST', ...args);
    };

    const put = async <D, P = D>(...args: RemoveFirst<Parameters<typeof call<D, P>>>): Promise<D> => {
        return await call<D, P>('PUT', ...args);
    };

    const patch = async <D, P = D>(...args: RemoveFirst<Parameters<typeof call<D, P>>>): Promise<D> => {
        return await call<D, P>('PATCH', ...args);
    };

    const del = async <D, P = D>(...args: RemoveFirst<Parameters<typeof call<D, P>>>): Promise<D> => {
        return await call<D, P>('DELETE', ...args);
    };

    return {fetch, call, get, post, put, patch, del, isLoading};
};

export default useAPI;

// Utility type to remove first parameter from the parameters tuple
export type RemoveFirst<T extends any[]> = T extends [infer _, ...infer R] ? R : never;
