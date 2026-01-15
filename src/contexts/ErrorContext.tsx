import {createContext, useContext, useState, ReactNode, useEffect} from 'react';
import {IError} from '../interfaces/IError';
import {AxiosError} from 'axios';
import {useNavigate} from 'react-router-dom';
import {resetErrorState, triggerAuthenticationError} from '../store/slices/errorSlice';
import {useDispatch} from 'react-redux';
import {logout} from '../store/slices/authSlice';
import {postLogout} from '../helpers/authHelper';

export type CatchError = Partial<AxiosError<IError> & IError> | null;

type ErrorContextType = {
    error: CatchError;
    setError: (error: CatchError) => void;
};

const ErrorContext = createContext<ErrorContextType | undefined>(undefined);

export const useError = () => {
    const context = useContext(ErrorContext);
    if (!context) {
        throw new Error('useError must be used within an ErrorProvider');
    }
    return context;
};

type ErrorProviderProps = {
    children: ReactNode;
};

export const ErrorProvider = ({children}: ErrorProviderProps) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [error, setError] = useState<CatchError>(null);

    useEffect(() => {
        if (error?.response?.status === 401) {
            console.log(error);
            dispatch(triggerAuthenticationError());
            dispatch(logout());
            postLogout();
            dispatch(resetErrorState());
        } else if (error?.response?.status) {
            navigate('/error', {replace: true});
        }
    }, [error]);

    return <ErrorContext.Provider value={{error, setError}}>{children}</ErrorContext.Provider>;
};
