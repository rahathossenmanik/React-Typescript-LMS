import {Route, Routes} from 'react-router-dom';
import {publicRoutes as routes} from './../routes/routes';
import ErrorBoundary from '../pages/errors/ErrorBoundary';
import ErrorFallback from '../pages/errors/ErrorFallback';
import Footer from './Footer';
import {memo} from 'react';
import TitledElement from '../components/helper/TitledElement';

const PublicLayout = () => {
    return (
        <>
            <ErrorBoundary fallback={<ErrorFallback />}>
                <div className='public-layout-with-header-footer'>
                    <Routes>
                        {routes.map(route => (
                            <Route key={route.path} path={route.path} element={<TitledElement route={route} />} />
                        ))}
                    </Routes>
                </div>
            </ErrorBoundary>
            <Footer />
        </>
    );
};

export default memo(PublicLayout);
