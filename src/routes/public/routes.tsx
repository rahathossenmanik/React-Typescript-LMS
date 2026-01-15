import {Navigate} from 'react-router-dom';
import Login from '../../pages/auth/Login';
import Registration from '../../pages/auth/Registration';
import {commonRoutes} from '../common/routes';
import {IRoute} from '../../interfaces/IRoute';
import HomePage from '../../pages/home/HomePage';
import Error500 from '../../pages/errors/Error500';
import ErrorFallback from '../../pages/errors/ErrorFallback';

export const publicRoutes: IRoute[] = [
    ...commonRoutes,
    {path: '/', element: <HomePage />, title: 'Home'},
    {path: '/login', element: <Login />, title: 'Login'},
    {path: '/registration', element: <Registration />, title: 'Registration'},
    // {path: '/forgot-password', element: <h2>Forgot Password</h2>, title: 'Forgot Password'},
    {path: '/error-500', element: <Error500 />, title: '500 - Service Unavailable'},
    {path: '/error', element: <ErrorFallback />, title: 'Something Went Wrong'},
    {path: '*', element: <Navigate to='/login' replace />}
];
