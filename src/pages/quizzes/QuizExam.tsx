import {useEffect, useState} from 'react';
import {Badge, Button, Card, Col, Container, Form, Row} from 'react-bootstrap';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {IQuiz, IQuizCompleteResponse, IQuizCompletionCheckResponse} from '../../interfaces/IQuiz';
import {QUIZ_API} from '../../constants/api/quizEndpoints';
import QuizResult from '../quizzes/QuizResult';
import CountdownTimer from '../../components/helper/CountdownTimer';
import QuizInitialization from '../quizzes/QuizInitialization';
import {finishQuizTracking, resetToSubmitAndQuit, startQuizTracking} from '../../store/slices/courseSlice';
import {useNavigate} from 'react-router-dom';
import LoadingPage from '../../components/data/LoadingPage';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import {sanitizeHtml} from '../../helpers/editorHelper';
import useAPI from '../../hooks/useAPI';

const QuizExam = (props: QuizExamProps) => {
    const {quizId} = props;
    const dispatch = useDispatch();
    const {post, isLoading} = useAPI();
    const {
        course: {toSubmitAndQuit, nextPathAfterSubmit}
    } = useSelector((state: RootState) => state);
    const navigate = useNavigate();
    const [quiz, setQuiz] = useState<IQuiz>({} as IQuiz);
    const [quizStarted, setQuizStarted] = useState<boolean>(false);
    const [answers, setAnswers] = useState<IAnswer[]>([]);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [isCompleted, setIsCompleted] = useState<boolean>(false);
    const [quizResult, setQuizResult] = useState<IQuizCompleteResponse>({} as IQuizCompleteResponse);

    useEffect(() => {
        const checkIsCompleteQuiz = async () => {
            setQuizStarted(false);
            setQuiz({} as IQuiz);
            setAnswers([]);
            setIsCompleted(false);
            setQuizResult({} as IQuizCompleteResponse);
            const payload = {
                quizId
            };
            const {
                isFinished = false,
                isStarted = false,
                quizHistory = {} as IQuizCompleteResponse
            }: IQuizCompletionCheckResponse = await post(QUIZ_API.is_completed_quiz(), payload);
            if (isFinished) {
                setIsCompleted(isFinished);
                setQuizResult(quizHistory || ({} as IQuizCompleteResponse));
            } else if (isStarted) {
                await handleStartQuiz();
            }
        };

        checkIsCompleteQuiz();
    }, [quizId]);

    useEffect(() => {
        const handleSubmitAndQuit = async () => {
            if (toSubmitAndQuit) {
                await submitQuiz();
                navigate(nextPathAfterSubmit);
                dispatch(resetToSubmitAndQuit());
            }
        };
        handleSubmitAndQuit();
    }, [toSubmitAndQuit]);

    const handleStartQuiz = async () => {
        if (!isCompleted && Object.entries(quizResult)?.length <= 0) {
            const payload = {
                quizId
            };
            const quiz = await post<IQuiz>(QUIZ_API.start_quiz(), payload);
            if (quiz) {
                setQuiz(quiz);
                setQuizStarted(true);
                dispatch(startQuizTracking());
            }
        }
    };

    const handleAnswerChange = (questionId: string = '', answer: string | number) => {
        setAnswers(prevAnswers => [
            ...prevAnswers,
            {
                question: questionId,
                answer: answer
            }
        ]);
    };

    const handleTimeUp = () => {
        submitQuiz();
    };

    const submitQuiz = async () => {
        setIsSubmitting(true);
        const payload = {
            quizId,
            answers
        };
        const res = await post<IQuizCompleteResponse, IQuiz>(QUIZ_API.submit_quiz(), payload);
        if (res) {
            setIsCompleted(true);
            setQuizResult(res);
            dispatch(finishQuizTracking());
        }
    };

    useDocumentTitle(quiz?.title);

    if (isLoading) return <LoadingPage />;
    return (
        <>
            {isCompleted && Object.entries(quizResult)?.length > 0 ? (
                <QuizResult {...quizResult} />
            ) : !quizStarted ? (
                <QuizInitialization onStartQuiz={handleStartQuiz} />
            ) : (
                <Container className='my-3'>
                    <Row>
                        <Col xs='12' className='mt-3'>
                            <Card className='border-0'>
                                <Card.Body>
                                    <Card.Title>
                                        <h1>{quiz?.title}</h1>
                                    </Card.Title>
                                    <Card.Subtitle className='d-flex justify-content-between my-3'>
                                        <Badge bg='success' className='fs-5'>
                                            Pass Grade: {quiz?.passGrade}%
                                        </Badge>
                                        {quizStarted && (
                                            <CountdownTimer timeLimit={quiz?.timeLimit} onTimeUp={handleTimeUp} />
                                        )}
                                    </Card.Subtitle>
                                    {quizStarted && (
                                        <Card className='border-0 shadow p-2'>
                                            <Card.Body>
                                                <Form className='quiz-questions'>
                                                    {quiz?.questions?.map((question, index) => (
                                                        <Form.Group
                                                            key={index + '.' + question?.question}
                                                            className='mb-4'
                                                        >
                                                            <Form.Label>
                                                                <h5 className='mt-3'>{`Question ${index + 1}.`}</h5>
                                                                <span
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: sanitizeHtml(question?.question || '')
                                                                    }}
                                                                />
                                                            </Form.Label>
                                                            {question.options.map((option, oIndex) => (
                                                                <Form.Check
                                                                    key={option}
                                                                    type='radio'
                                                                    label={
                                                                        <Card className=' quiz-questions border-0 shadow-sm ms-2'>
                                                                            <Card.Body>
                                                                                <span
                                                                                    className='option d-flex-align-items-center'
                                                                                    dangerouslySetInnerHTML={{
                                                                                        __html: sanitizeHtml(
                                                                                            option || ''
                                                                                        )
                                                                                    }}
                                                                                />
                                                                            </Card.Body>
                                                                        </Card>
                                                                    }
                                                                    name={`question-${index}`}
                                                                    id={`question-${index}-${oIndex}`}
                                                                    value={option}
                                                                    onChange={() =>
                                                                        handleAnswerChange(question?._id, option)
                                                                    }
                                                                    className='d-flex align-items-center'
                                                                />
                                                            ))}
                                                        </Form.Group>
                                                    ))}
                                                </Form>

                                                <Button variant='primary' onClick={submitQuiz} disabled={isSubmitting}>
                                                    Submit Quiz
                                                </Button>
                                            </Card.Body>
                                        </Card>
                                    )}
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            )}
        </>
    );
};

export default QuizExam;

export interface QuizExamProps {
    quizId: number;
}

export interface IAnswer {
    question: string;
    answer: string | number;
}
