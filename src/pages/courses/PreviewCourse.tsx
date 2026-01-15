import {Accordion, Badge, Button, Card, Col, Container, ListGroup, Nav, Row} from 'react-bootstrap';
import {
    FaCheckSquare,
    FaClock,
    FaFileAlt,
    FaGlobe,
    FaGraduationCap,
    FaLock,
    FaUnlock,
    FaUserCircle,
    FaUsers,
    FaVideo
} from 'react-icons/fa';
import {useNavigate, useParams} from 'react-router-dom';
import {useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {useEffect, useState} from 'react';
import {ICourse} from '../../interfaces/ICourse';
import {COURSE_API} from '../../constants/api/courseEndpoints';
import {CONTENT_TYPE} from '../../constants/enum/contentType';
import LoadingPage from '../../components/data/LoadingPage';
import {IEnrollStatus} from '../../interfaces/IEnrollStatus';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import useAPI from '../../hooks/useAPI';

const PreviewCourse = () => {
    const params = useParams();
    const {courseId = ''} = params;
    const navigate = useNavigate();
    const {get, post, isLoading} = useAPI();
    const {isAuthenticated} = useSelector((state: RootState) => state.auth);
    const [isEnrolled, setIsEnrolled] = useState<boolean>(false);
    const [course, setCourse] = useState<ICourse>({} as ICourse);

    useEffect(() => {
        const getArticleByArticleId = async () => {
            if (isAuthenticated) {
                const res = await post<IEnrollStatus, ICourse>(COURSE_API.is_enrolled(), {
                    courseId: Number(courseId)
                });
                if (res) {
                    res?.isEnrolled && setIsEnrolled(res?.isEnrolled);
                    setCourse(res?.course);
                }
            } else {
                const res = await get<ICourse>(COURSE_API.get_course_preview(courseId));
                res && setCourse(res);
            }
        };

        getArticleByArticleId();
    }, []);

    useDocumentTitle(course?.title);

    const getModuleIcon = (contentType: string = '') => {
        switch (contentType) {
            case CONTENT_TYPE.Article:
                return <FaFileAlt />;
            case CONTENT_TYPE.Video:
                return <FaVideo />;
            case CONTENT_TYPE.Quiz:
                return <FaCheckSquare />;
            default:
                return <FaGlobe />;
        }
    };

    const onEnroll = async () => {
        const res = await post(COURSE_API.enroll_course(), {courseId});
        if (res) navigate(`/course/lessons/${courseId}/${1}/${1}`);
    };

    if (isLoading) return <LoadingPage />;
    return (
        <Container className='my-3'>
            <Card className='border-0 shadow'>
                <Card.Body>
                    <Row>
                        <Col sm='6' className='mt-3'>
                            <Card.Title>
                                <h1 className='h3'>{course?.title}</h1>
                            </Card.Title>
                            <Card.Subtitle className='mb-3 text-muted'>
                                <Row className='mt-3'>
                                    <Col sm='12'>
                                        <FaGraduationCap />
                                        {` ${course?.level} . `}
                                        <FaClock />
                                        {` ${course?.timeline} Weeks`}
                                    </Col>
                                </Row>
                                <Row className='mt-3'>
                                    <Col sm='12'>
                                        <FaUserCircle />
                                        {` ${course?.instructor?.name}`}
                                    </Col>
                                </Row>
                            </Card.Subtitle>
                            <Row>
                                <h5>Course Index:</h5>
                            </Row>
                            <Accordion defaultActiveKey={['0', '1']} alwaysOpen>
                                {course?.courseIndex?.map((week, i) => (
                                    <Accordion.Item key={i} eventKey={i.toString()} className='border-sm'>
                                        <Accordion.Header>Week - {i + 1}</Accordion.Header>
                                        <Accordion.Body className='p-0'>
                                            <ListGroup className='rounded-0'>
                                                {week?.map((module, j) => (
                                                    <ListGroup.Item
                                                        key={i + '-' + j}
                                                        as='li'
                                                        className='d-flex justify-content-between align-items-center border-sm py-3'
                                                    >
                                                        {getModuleIcon(module?.contentType)}
                                                        <div className='ms-2 me-auto'>{module?.contentId?.title}</div>
                                                        <Badge bg='primary' pill>
                                                            {isAuthenticated ? <FaUnlock /> : <FaLock />}
                                                        </Badge>
                                                    </ListGroup.Item>
                                                ))}
                                            </ListGroup>
                                        </Accordion.Body>
                                    </Accordion.Item>
                                ))}
                            </Accordion>
                        </Col>
                        <Col sm='6' className='mt-3'>
                            <Card className='border-0'>
                                <Card.Body>
                                    <Card.Img
                                        className='rounded'
                                        variant='top'
                                        src={course?.thumbnail || 'https://via.placeholder.com/150x100'}
                                    />
                                    <ListGroup className='mt-3'>
                                        <ListGroup.Item
                                            as='li'
                                            className='d-flex justify-content-between align-items-center border-sm py-2'
                                        >
                                            <FaUsers />
                                            <div className='ms-2 me-auto'>No. of Students</div>
                                            <Badge bg='primary' pill>
                                                {course?.numStudents} Enrolled
                                            </Badge>
                                        </ListGroup.Item>
                                        <ListGroup.Item
                                            as='li'
                                            className='d-flex justify-content-between align-items-center border-sm py-2'
                                        >
                                            <FaFileAlt />
                                            <div className='ms-2 me-auto'>No. of Articles</div>
                                            <Badge bg='primary' pill>
                                                {course?.numArticles} Modules
                                            </Badge>
                                        </ListGroup.Item>
                                        <ListGroup.Item
                                            as='li'
                                            className='d-flex justify-content-between align-items-center border-sm py-2'
                                        >
                                            <FaVideo />
                                            <div className='ms-2 me-auto'>No. of Videos</div>
                                            <Badge bg='primary' pill>
                                                {course?.numVideos} Modules
                                            </Badge>
                                        </ListGroup.Item>
                                        <ListGroup.Item
                                            as='li'
                                            className='d-flex justify-content-between align-items-center border-sm py-2'
                                        >
                                            <FaCheckSquare />
                                            <div className='ms-2 me-auto'>No. of Quizzes</div>
                                            <Badge bg='primary' pill>
                                                {course?.numQuizzes} Modules
                                            </Badge>
                                        </ListGroup.Item>
                                        <ListGroup.Item
                                            as='li'
                                            className='d-flex justify-content-between align-items-center border-sm py-2'
                                        >
                                            <FaClock />
                                            <div className='ms-2 me-auto'>Duration</div>
                                            <Badge bg='primary' pill>
                                                {course?.timeline} Weeks
                                            </Badge>
                                        </ListGroup.Item>
                                    </ListGroup>
                                    {isAuthenticated &&
                                        (isEnrolled ? (
                                            <Nav.Link href={`/course/lessons/${courseId}/${1}/${1}`} className='ps-2'>
                                                <Button variant='primary' size='lg' className='w-100 mt-5'>
                                                    Continue
                                                </Button>
                                            </Nav.Link>
                                        ) : (
                                            <Nav.Link onClick={onEnroll} className='ps-2'>
                                                <Button variant='primary' size='lg' className='w-100 mt-5'>
                                                    Enroll
                                                </Button>
                                            </Nav.Link>
                                        ))}
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default PreviewCourse;
