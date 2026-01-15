import {Badge, Button, Card, Col, OverlayTrigger, Row, Tooltip} from 'react-bootstrap';
import {FaCheckSquare, FaClipboardCheck, FaClock, FaGraduationCap} from 'react-icons/fa';
import {useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {IQuiz} from '../../interfaces/IQuiz';
import {useNavigate} from 'react-router-dom';
import NoDataCard from '../data/NoDataCard';
import {formatTimeToMinute} from '../../helpers/commonHelper';
import {useToaster} from '../../contexts/ToasterContext';

const QuizGrid = (props: QuizGridProps) => {
    const {quizzes, hasButton} = props;
    const navigate = useNavigate();
    const {showToaster} = useToaster();
    const {isAuthenticated} = useSelector((state: RootState) => state.auth);

    const onShowToaster = () => {
        showToaster('error', 'Please Login to Take Quiz');
    };

    const onNavigateQuiz = (quizId: number) => {
        navigate(`/quiz/exam/${quizId}`);
    };

    if (quizzes?.length === 0) return <NoDataCard />;
    return (
        <Row className='justify-content-between grid-section'>
            {quizzes?.map(quiz => (
                <Col key={quiz?.quizId} xl='3' lg='4' md='6' sm='12' className='mt-3 d-flex'>
                    <Card className='flex-fill border-0 shadow'>
                        <Card.Img variant='top' src={quiz?.thumbnail || 'https://via.placeholder.com/150x100'} />
                        <Card.Body className='d-flex flex-column justify-content-between'>
                            <Row className='justify-content-between mb-3'>
                                <Col xs='6'>
                                    <Badge bg='warning' text='dark'>
                                        <FaCheckSquare />
                                        {` ${quiz?.numQuestions} Questions`}
                                    </Badge>
                                </Col>
                                <Col xs='6' className='text-end'>
                                    <Badge bg='danger'>
                                        <FaClock />
                                        {` ${formatTimeToMinute(quiz?.timeLimit)}`}
                                    </Badge>
                                </Col>
                            </Row>
                            <Card.Title>{quiz?.title}</Card.Title>
                            <Row className='mb-3'>
                                <Col xs='12' className='text-muted'>
                                    <FaGraduationCap />
                                    {` Level: ${quiz?.level}`}
                                </Col>
                                <Col xs='12' className='text-muted'>
                                    <FaClipboardCheck />
                                    {` Pass Grade: ${quiz?.passGrade} %`}
                                </Col>
                            </Row>
                            {hasButton &&
                                (isAuthenticated ? (
                                    quiz?.isFinished ? (
                                        <Button variant='primary' onClick={() => onNavigateQuiz(quiz?.quizId)}>
                                            Preview
                                        </Button>
                                    ) : (
                                        <Button variant='outline-primary' onClick={() => onNavigateQuiz(quiz?.quizId)}>
                                            Start Quiz
                                        </Button>
                                    )
                                ) : (
                                    <OverlayTrigger overlay={<Tooltip>Please Login to Take Quiz</Tooltip>}>
                                        <Row className='m-0'>
                                            <Button variant='secondary' onClick={onShowToaster}>
                                                Start Quiz
                                            </Button>
                                        </Row>
                                    </OverlayTrigger>
                                ))}
                        </Card.Body>
                    </Card>
                </Col>
            ))}
            <Col className='d-flex flex-auto'></Col>
        </Row>
    );
};

export default QuizGrid;

export interface QuizGridProps {
    quizzes: IQuiz[];
    hasButton?: boolean;
}
