import {Route, Routes, matchPath, useLocation, useNavigate} from 'react-router-dom';
import {authProtectedRoutes as routes} from './../routes/routes';
import ErrorBoundary from '../pages/errors/ErrorBoundary';
import ErrorFallback from '../pages/errors/ErrorFallback';
import Footer from './Footer';
import SideBar from './SideBar';
import {Col, Row} from 'react-bootstrap';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../store/store';
import {memo, useEffect} from 'react';
import {Role} from '../constants/enum/roles';
import CourseLesson from '../pages/courses/enroll/CourseLesson';
import CourseLayout from './CourseLayout';
import {enterCourseLayout, exitCourseLayout} from '../store/slices/layoutSlice';
import TitledElement from '../components/helper/TitledElement';

const courseLayoutPath = '/course/lessons/*';

const LoggedInLayout = () => {
    const {
        auth: {
            user: {role}
        },
        course: {isQuizRunning},
        layout: {isCourseLayout, hasFooter, hasMainSidebar},
        error: {isServerError}
    } = useSelector((state: RootState) => state);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const path = location.pathname;

    useEffect(() => {
        if (isServerError) navigate('/error-500', {replace: true});
    }, [isServerError]);

    useEffect(() => {
        const pathMatch = matchPath(courseLayoutPath, path);
        if (pathMatch) {
            dispatch(enterCourseLayout());
        } else {
            isCourseLayout && dispatch(exitCourseLayout());
        }
    }, [path]);

    useEffect(() => {
        const handleBeforeUnload = (event: BeforeUnloadEvent) => {
            if (isQuizRunning && path.includes('/quiz/exam')) {
                const confirmationMessage = 'Are you sure you want to navigate away? Unsaved changes will be lost.';
                event.returnValue = confirmationMessage; // Return a string to trigger the confirmation dialog
            }
        };

        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [isQuizRunning, path]);

    return (
        <>
            <div className='landing-container-with-menu w-100 m-0 p-0'>
                <Row className='h-100 m-0 p-0'>
                    {!isCourseLayout && hasMainSidebar && (
                        <Col lg='2' md='3' sm='4' className='hidden-on-small-screen shadow shadow-right h-100 px-0'>
                            <SideBar />
                        </Col>
                    )}
                    <Col
                        className='logged-in-content-body d-flex flex-column flex-auto h-100 px-0'
                        style={{overflowY: 'auto'}}
                    >
                        <ErrorBoundary fallback={<ErrorFallback />}>
                            <Routes>
                                {routes?.map(route => (
                                    <Route
                                        key={route?.path}
                                        path={route?.path}
                                        element={route?.element && <TitledElement route={route} />}
                                    >
                                        {route?.children?.map(child =>
                                            child?.roles?.includes(role as Role) ? (
                                                <Route
                                                    key={child?.path}
                                                    path={child?.path}
                                                    element={<TitledElement route={child} />}
                                                />
                                            ) : null
                                        )}
                                    </Route>
                                ))}
                                <Route path={courseLayoutPath} element={<CourseLayout />}>
                                    <Route path=':courseId/:weekNo/:moduleNo' element={<CourseLesson />} />
                                </Route>
                            </Routes>
                        </ErrorBoundary>
                        <Col className='d-flex flex-auto'></Col>
                        {hasFooter && <Footer />}
                    </Col>
                </Row>
            </div>
        </>
    );
};

export default memo(LoggedInLayout);
