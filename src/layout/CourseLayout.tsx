import {Outlet, useNavigate, useParams} from 'react-router-dom';
import ErrorBoundary from '../pages/errors/ErrorBoundary';
import ErrorFallback from '../pages/errors/ErrorFallback';
import {Button, Col, Nav, Row} from 'react-bootstrap';
import {memo, useEffect, useState} from 'react';
import CourseSidebar from './CourseSidebar';
import {ICourse, Progress} from '../interfaces/ICourse';
import {COURSE_API} from '../constants/api/courseEndpoints';
import {CONTENT_TYPE} from '../constants/enum/contentType';
import {FaArrowLeft, FaArrowRight, FaHome} from 'react-icons/fa';
import {RootState} from '../store/store';
import {useSelector} from 'react-redux';
import LoadingPage from '../components/data/LoadingPage';
import useAPI from '../hooks/useAPI';

const CourseLayout = () => {
    const params = useParams();
    const {courseId = '', weekNo = '', moduleNo = ''} = params;
    const {
        course: {isQuizRunning}
    } = useSelector((state: RootState) => state);
    const {get, post, isLoading} = useAPI();
    const navigate = useNavigate();
    const [course, setCourse] = useState<ICourse>({} as ICourse);
    const [contentType, setContentType] = useState<CONTENT_TYPE>();
    const [contentId, setContentId] = useState<number>();

    useEffect(() => {
        getCourseByCourseId();
    }, [courseId]);

    const getCourseByCourseId = async () => {
        const res = await get<ICourse>(COURSE_API.get_by_course_id(courseId));
        if (!res?.courseIndex?.[Number(weekNo) - 1]) {
            navigate('/error-404', {replace: true});
        } else if (!res?.courseIndex?.[Number(weekNo) - 1]?.[Number(moduleNo) - 1]) {
            navigate('/error-404', {replace: true});
        }
        res && setCourse(res);
    };

    useEffect(() => {
        if (Object.entries(course)?.length > 0) {
            setContentType(course?.courseIndex?.[Number(weekNo) - 1]?.[Number(moduleNo) - 1]?.contentType);
            setContentId(
                course?.courseIndex?.[Number(weekNo) - 1]?.[Number(moduleNo) - 1]?.contentId?.articleId ||
                    course?.courseIndex?.[Number(weekNo) - 1]?.[Number(moduleNo) - 1]?.contentId?.videoId ||
                    course?.courseIndex?.[Number(weekNo) - 1]?.[Number(moduleNo) - 1]?.contentId?.quizId
            );
        }
    }, [course, weekNo, moduleNo]);

    const getPreviousModulePath = () => {
        const week = Number(weekNo);
        const weekIndex = week - 1;
        const module = Number(moduleNo);
        const moduleIndex = module - 1;
        if (week === 1 && module === 1) return '';
        if (course?.courseIndex?.[weekIndex]?.[moduleIndex - 1])
            return `/course/lessons/${courseId}/${week}/${module - 1}`;
        if (course?.courseIndex?.[weekIndex - 1]?.[course?.courseIndex?.[weekIndex - 1]?.length - 1])
            return `/course/lessons/${courseId}/${week - 1}/${course?.courseIndex?.[week - 1]?.length}`;
        return ``;
    };

    const getNextModulePath = () => {
        const week = Number(weekNo);
        const weekIndex = week - 1;
        const module = Number(moduleNo);
        const moduleIndex = module - 1;
        if (week === course?.courseIndex?.length && module === course?.courseIndex[weekIndex]?.length) return '';
        if (course?.courseIndex?.[weekIndex]?.[moduleIndex + 1])
            return `/course/lessons/${courseId}/${week}/${module + 1}`;
        if (course?.courseIndex?.[weekIndex + 1]?.[0]) return `/course/lessons/${courseId}/${week + 1}/${1}`;
        return ``;
    };

    const onCompleteModule = async () => {
        const progress: Progress = {
            weekNo: Number(weekNo),
            moduleNo: Number(moduleNo),
            isCompleted: true
        };
        const payload = {courseId, progress};
        const res = await post(COURSE_API.update_course_progress(), payload);
        if (res) {
            navigate(getNextModulePath() ? getNextModulePath() : '/');
            getCourseByCourseId();
        }
    };

    if (isLoading) return <LoadingPage />;
    return (
        <>
            <div className='landing-container-with-menu w-100 m-0 p-0'>
                <Row className='h-100 m-0 p-0'>
                    <Col
                        lg='3'
                        md='4'
                        sm='5'
                        className='hidden-on-small-screen shadow shadow-right d-flex flex-column flex-auto h-100 px-0 py-3'
                        style={{overflowY: 'auto'}}
                    >
                        <CourseSidebar course={course} />
                    </Col>
                    <Col
                        className='logged-in-content-body d-flex flex-column flex-auto h-100 px-0'
                        style={{overflowY: 'auto'}}
                    >
                        <ErrorBoundary fallback={<ErrorFallback />}>
                            <div className='d-flex flex-column justify-content-between h-100'>
                                <Outlet context={{contentType, contentId}} />
                                {!isQuizRunning && (
                                    <div className='d-flex justify-content-between my-3 p-3 pb-4'>
                                        <Nav.Link
                                            href={getPreviousModulePath() ? getPreviousModulePath() : '/'}
                                            className='ps-2'
                                        >
                                            {getPreviousModulePath() ? (
                                                <Button>
                                                    <FaArrowLeft className='me-2' />
                                                    Previous
                                                </Button>
                                            ) : (
                                                <Button>
                                                    <FaHome className='me-2' />
                                                    Home
                                                </Button>
                                            )}
                                        </Nav.Link>
                                        <Nav.Link onClick={onCompleteModule} className='ps-2'>
                                            {getNextModulePath() ? (
                                                <Button>
                                                    Complete & Next
                                                    <FaArrowRight className='ms-2' />
                                                </Button>
                                            ) : (
                                                <Button>
                                                    Complete & Home
                                                    <FaHome className='ms-2' />
                                                </Button>
                                            )}
                                        </Nav.Link>
                                    </div>
                                )}
                            </div>
                        </ErrorBoundary>
                        <Col className='d-flex flex-auto'></Col>
                    </Col>
                </Row>
            </div>
        </>
    );
};

export default memo(CourseLayout);
