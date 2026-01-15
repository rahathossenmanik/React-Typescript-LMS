import {Navigate} from 'react-router-dom';
import {commonRoutes} from '../common/routes';
import {IRoute} from '../../interfaces/IRoute';
import Error404 from '../../pages/errors/Error404';
import Error500 from '../../pages/errors/Error500';
import Dashboard from '../../pages/dashboard/Dashboard';
import ErrorPage from '../../pages/errors/ErrorPage';
import Error403 from '../../pages/errors/Error403';
import {PERMISSIONS} from '../../constants/json/permissions';
import {articleRoutes} from './articleRoutes';
import {quizRoutes} from './quizRoutes';
import {videoRoutes} from './videoRoutes';
import {courseRoutes} from './courseRoutes';
import {userRoutes} from './userRoutes';

export const roleRoutes: IRoute[] = [
    {
        path: '/',
        element: <Dashboard />,
        title: 'Dashboard',
        roles: PERMISSIONS.Dashboard
    },
    {
        path: 'article',
        children: articleRoutes
    },
    {
        path: 'quiz',
        children: quizRoutes
    },
    {
        path: 'video',
        children: videoRoutes
    },
    {
        path: 'course',
        children: courseRoutes
    },
    {
        path: 'user',
        children: userRoutes
    }
];

export const authProtectedRoutes: IRoute[] = [
    ...commonRoutes,
    ...roleRoutes,
    {path: '/login', element: <Navigate to='/' replace />, title: ''},
    {path: '/registration', element: <Navigate to='/' replace />, title: ''},
    {path: '/error-403', element: <Error403 />, title: '403- Forbidden'},
    {path: '/error-404', element: <Error404 />, title: '404- Not Found'},
    {path: '/error-500', element: <Error500 />, title: '500 - Service Unavailable'},
    {path: '/error', element: <ErrorPage />, title: 'Error'},
    {path: '*', element: <Navigate to='/error-404' replace />, title: ''}
];
