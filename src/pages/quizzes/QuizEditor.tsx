import {Form, Button, Row, Col, Container, Card} from 'react-bootstrap';
import {Level} from '../../constants/enum/level';
import Input from '../../components/form/Input';
import useForm from '../../hooks/useForm';
import {FormEvent, useEffect, useState} from 'react';
import SelectInput from '../../components/form/SelectInput';
import QuestionsEditor from './QuestionsEditor';
import {IQuestion, IQuiz} from '../../interfaces/IQuiz';
import {useLocation, useNavigate} from 'react-router-dom';
import {RootState} from '../../store/store';
import {useSelector} from 'react-redux';
import {QUIZ_API} from '../../constants/api/quizEndpoints';
import {passGradeValidation, positiveNumberValidation} from '../../helpers/validations';
import {formatTimeToMinute} from '../../helpers/commonHelper';
import useAPI from '../../hooks/useAPI';

const levelOptions = Object.values(Level).map(level => ({label: String(level), value: String(level)}));

const QuizEditor = () => {
    const {post, put, isLoading} = useAPI();
    const navigate = useNavigate();
    const location = useLocation();
    const {state: quiz} = location as {state: IQuiz};

    const initialValues = {
        title: quiz?.title || '',
        numQuestions: quiz?.numQuestions || '',
        timeLimit: quiz?.timeLimit || '',
        level: quiz?.level || '',
        passGrade: quiz?.passGrade || '',
        questions: quiz?.questions || []
    };
    const {title, timeLimit, level, passGrade} = initialValues;

    const {values, isValid, handleChange} = useForm(initialValues);
    const [validated, setValidated] = useState(false);
    const [questions, setQuestions] = useState<IQuestion[]>(initialValues?.questions);
    const {user} = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        if (!quiz) {
            navigate('/quiz/new', {replace: true});
        }
    }, [quiz, navigate]);

    const handleQuestions = (questions: IQuestion[]) => {
        setQuestions(questions);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        const form = event.currentTarget;
        event.preventDefault();
        event.stopPropagation();
        const isValid = form.checkValidity() === true;
        setValidated(true);
        if (isValid) {
            await onSubmit();
        }
    };

    const onSubmit = async () => {
        if (isValid) {
            const payload = {
                ...values,
                questions,
                quizId: quiz?.quizId || undefined,
                numQuestions: questions?.length,
                instructor: quiz?.instructor || user?._id,
                date: quiz?.date || new Date(),
                thumbnail: quiz?.thumbnail || 'https://via.placeholder.com/150x100'
            };

            const _id = quiz?._id;
            const res = _id ? await put(QUIZ_API.edit(_id), payload) : await post(QUIZ_API.create(), payload);
            res && navigate('/quiz/list');
        }
    };

    return (
        <Container className='my-3'>
            <Row>
                <Col xs='12' className='mt-3'>
                    <Card className='border-0'>
                        <Card.Body>
                            <Form noValidate validated={validated} onSubmit={handleSubmit}>
                                <Input
                                    name='title'
                                    label='Quiz Title'
                                    placeholder='Enter quiz title'
                                    initialValue={title}
                                    onChange={handleChange}
                                    isRequired
                                />

                                <Row>
                                    <Col>
                                        <SelectInput
                                            name='level'
                                            label='Level of Difficulty'
                                            options={levelOptions}
                                            initialValue={level}
                                            onChange={handleChange}
                                            isRequired
                                        />
                                    </Col>
                                    <Col>
                                        <Input
                                            name='timeLimit'
                                            label='Time Limit (seconds)'
                                            placeholder='Enter time limit'
                                            type='number'
                                            initialValue={timeLimit}
                                            onChange={handleChange}
                                            validation={positiveNumberValidation}
                                            isRequired
                                        />
                                        {values?.timeLimit && <p>{formatTimeToMinute(values?.timeLimit)}</p>}
                                    </Col>
                                    <Col>
                                        <Input
                                            name='passGrade'
                                            label='Pass Grade (%)'
                                            placeholder='Enter pass grade'
                                            type='number'
                                            initialValue={passGrade}
                                            onChange={handleChange}
                                            validation={passGradeValidation}
                                            isRequired
                                        />
                                    </Col>
                                </Row>

                                <QuestionsEditor initialQuestions={questions} handleQuestions={handleQuestions} />

                                <Row className='mt-3'>
                                    <Button
                                        type='submit'
                                        variant='primary'
                                        size='lg'
                                        className='mt-5'
                                        disabled={isLoading}
                                    >
                                        Save Quiz
                                    </Button>
                                </Row>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default QuizEditor;
