import {Card, Col, Container, Row} from 'react-bootstrap';
import {IQuestion, IQuizCompleteResponse} from '../../interfaces/IQuiz';
import {FaCheckCircle, FaDotCircle, FaRegCircle, FaTimesCircle} from 'react-icons/fa';
import {sanitizeHtml} from '../../helpers/editorHelper';

const QuizResult = (props: IQuizCompleteResponse) => {
    const {isPassed, score, passGrade, totalQuestions, correctAnswers, userAnswers, questions} = props;

    const getIcon = (option: string, question: IQuestion) => {
        const {answer, _id} = question;
        const uAnswer = userAnswers?.find(question => question?.question === _id)?.answer;

        if (option === answer && option === uAnswer) return <FaCheckCircle />;
        if (option !== answer && option === uAnswer) return <FaTimesCircle />;
        if (option === answer && option !== uAnswer) return <FaDotCircle />;
        return <FaRegCircle />;
    };

    const getLabelClass = (option: string, question: IQuestion) => {
        const {answer, _id} = question;
        const uAnswer = userAnswers?.find(question => question?.question === _id)?.answer;
        if (option === answer && option === uAnswer) return 'text-success';
        if (option !== answer && option === uAnswer) return 'text-danger';
        if (option === answer && option !== uAnswer) return 'text-primary';
        return '';
    };
    return (
        <Container className='my-3'>
            <Row>
                <Col xs='12' className='mt-3'>
                    <Card className='border-0 quiz-questions'>
                        <Card.Body>
                            <h1>Quiz Results</h1>
                            <div className='text-center mt-5'>
                                <h3>
                                    {isPassed ? (
                                        <span className='text-success'>Congratulations, you passed!</span>
                                    ) : (
                                        <span className='text-danger'>You did not pass the quiz.</span>
                                    )}
                                </h3>
                                <p>Score: {score}%</p>
                                <p>Pass Grade: {passGrade}%</p>
                                <p>Total Questions: {totalQuestions}</p>
                                <p>Correct Answers: {correctAnswers}</p>
                            </div>
                            <h4>Answer Breakdown</h4>
                            {questions?.map((question, index) => {
                                return (
                                    <div key={index} className='mb-3'>
                                        <h5 className='mt-3'>{`Question ${index + 1}.`}</h5>
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html: sanitizeHtml(question?.question || '')
                                            }}
                                        />
                                        <Row className='mb-3'>
                                            {question?.options?.map(option => (
                                                <Col
                                                    key={index + '' + option}
                                                    xs='12'
                                                    className={`py-1 ${getLabelClass(option, question)}`}
                                                >
                                                    <Card className='border-0 shadow-sm'>
                                                        <Card.Body className='d-flex align-items-center'>
                                                            {getIcon(option, question)}
                                                            <span
                                                                className='option ms-3'
                                                                dangerouslySetInnerHTML={{
                                                                    __html: sanitizeHtml(option || '')
                                                                }}
                                                            />
                                                        </Card.Body>
                                                    </Card>
                                                </Col>
                                            ))}
                                        </Row>
                                    </div>
                                );
                            })}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default QuizResult;
