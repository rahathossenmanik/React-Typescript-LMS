import {Badge, Button, Card, Col, Row} from 'react-bootstrap';
import {FaCheckSquare, FaClock, FaFileAlt, FaGraduationCap, FaUserTie, FaUsers, FaVideo} from 'react-icons/fa';
import {useNavigate} from 'react-router-dom';
import {useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {ICourse} from '../../interfaces/ICourse';
import NoDataCard from '../data/NoDataCard';

const CourseGrid = (props: CourseGridProps) => {
    const {courses, hasButton} = props;
    const navigate = useNavigate();
    const {isAuthenticated} = useSelector((state: RootState) => state.auth);

    const onPreviewCourse = (courseId: number) => {
        navigate(`/course/preview/${courseId}`);
    };

    if (courses?.length === 0) return <NoDataCard />;
    return (
        <Row className='justify-content-between grid-section'>
            {courses?.map(course => (
                <Col key={course?.courseId} xl='3' lg='4' md='6' sm='12' className='mt-3 d-flex'>
                    <Card className='flex-fill border-0 shadow'>
                        <Card.Img variant='top' src={course?.thumbnail || 'https://via.placeholder.com/150x100'} />
                        <Card.Body className='d-flex flex-column justify-content-between'>
                            <Row className='justify-content-between mb-3'>
                                <Col xs='6'>
                                    <Badge bg='primary'>
                                        <FaFileAlt />
                                        {` ${course?.numArticles} Articles`}
                                    </Badge>
                                </Col>
                                <Col xs='6' className='text-end'>
                                    <Badge bg='danger'>
                                        <FaVideo />
                                        {` ${course?.numVideos} Videos`}
                                    </Badge>
                                </Col>
                                <Col xs='6'>
                                    <Badge bg='warning' text='dark'>
                                        <FaCheckSquare />
                                        {` ${course?.numQuizzes} Quizzes`}
                                    </Badge>
                                </Col>
                                <Col xs='6' className='text-end'>
                                    <Badge bg='success'>
                                        <FaClock />
                                        {` ${course?.timeline} Weeks`}
                                    </Badge>
                                </Col>
                            </Row>
                            <Card.Title>{course?.title}</Card.Title>
                            <Row className='mb-3'>
                                <Col xs='12' className='text-muted'>
                                    <FaGraduationCap />
                                    {` Level: ${course?.level}`}
                                </Col>
                                <Col xs='12' className='text-muted'>
                                    <FaUserTie />
                                    {` Instructor: ${course?.instructor?.name}`}
                                </Col>
                                <Col xs='12' className='text-muted'>
                                    <FaUsers />
                                    {` Students: ${course?.numStudents || 0}`}
                                </Col>
                            </Row>
                            {hasButton &&
                                (isAuthenticated ? (
                                    <Button
                                        variant={course?.isEnrolled ? 'primary' : 'outline-primary'}
                                        onClick={() => onPreviewCourse(course?.courseId)}
                                    >
                                        {course?.isEnrolled ? 'Continue' : 'Enroll'}
                                    </Button>
                                ) : (
                                    <Button variant='light' onClick={() => onPreviewCourse(course?.courseId)}>
                                        Preview
                                    </Button>
                                ))}
                        </Card.Body>
                    </Card>
                </Col>
            ))}
            <Col className='d-flex flex-auto'></Col>
        </Row>
    );
};

export default CourseGrid;

export interface CourseGridProps {
    courses: ICourse[];
    hasButton?: boolean;
}
