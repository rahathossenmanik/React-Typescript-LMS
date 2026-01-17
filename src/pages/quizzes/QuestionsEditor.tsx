import {Button, Col, Form, Row} from 'react-bootstrap';
import {IQuestion} from '../../interfaces/IQuiz';
import {useEffect, useState} from 'react';
import {FaTrash} from 'react-icons/fa';
import TinyMCEEditor from '../../components/editor/TinyMCEEditor';
import {Field} from '../../hooks/useForm';

const QuestionsEditor = (props: QuestionsEditorProps) => {
    const {initialQuestions, handleQuestions} = props;
    const [questions, setQuestions] = useState<IQuestion[]>(initialQuestions);
    const [isEnabledQRichText, setIsEnabledQRichText] = useState<boolean>(true);
    const [isEnabledOptRichText, setIsEnabledOptRichText] = useState<boolean>(true);

    useEffect(() => {
        handleQuestions(questions);
    }, [questions]);

    // Function to handle question changes
    const handleQuestionChange = (qIndex: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {value} = e.target;
        const newQuestions: IQuestion[] = [...questions];
        newQuestions[qIndex].question = value;
        setQuestions(newQuestions);
    };

    // Function to handle option check
    const handleOptionCheck = (qIndex: number, oIndex: number) => {
        const newQuestions: IQuestion[] = [...questions];
        newQuestions[qIndex].answer = questions[qIndex].options[oIndex];
        setQuestions(newQuestions);
    };

    // Function to handle option changes
    const handleOptionChange = (
        qIndex: number,
        oIndex: number,
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const {value} = e.target;
        const newQuestions = [...questions];
        newQuestions[qIndex].options[oIndex] = value;
        setQuestions(newQuestions);
    };

    // Function to add a new question
    const addQuestion = () => {
        setQuestions([...questions, {question: '', options: [''], answer: ''}]);
    };

    // Function to remove a question
    const removeQuestion = (qIndex: number) => {
        const newQuestions = questions.filter((_, i) => i !== qIndex);
        setQuestions(newQuestions);
    };

    // Function to add a new option
    const addOption = (qIndex: number) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options.push('');
        setQuestions(newQuestions);
    };

    // Function to remove an option
    const removeOption = (qIndex: number, oIndex: number) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options = newQuestions[qIndex].options.filter((_, i) => i !== oIndex);
        setQuestions(newQuestions);
    };

    const handleRichQChange = (name: string, field: Field) => {
        const qIndex = Number(name);
        const {value} = field;
        const newQuestions: IQuestion[] = [...questions];
        newQuestions[qIndex].question = String(value);
        setQuestions(newQuestions);
    };

    const handleRichOptChange = (name: string, field: Field) => {
        const [qIndexS, oIndexS] = name.split('-');
        const qIndex = Number(qIndexS);
        const oIndex = Number(oIndexS);
        const {value} = field;
        const newQuestions: IQuestion[] = [...questions];
        newQuestions[qIndex].options[oIndex] = String(value);
        setQuestions(newQuestions);
    };

    const handleQRichText = () => {
        setIsEnabledQRichText(prev => !prev);
    };

    const handleOptRichText = () => {
        setIsEnabledOptRichText(prev => !prev);
    };

    return (
        <>
            <Row className='justify-content-between'>
                <Col md={6}>
                    <h4>Questions</h4>
                </Col>
                <Col md={6} className='d-flex justify-content-end'>
                    <Form.Check
                        type='switch'
                        label='Richtext Question'
                        checked={isEnabledQRichText}
                        onChange={handleQRichText}
                        className='mx-2'
                    />
                    <Form.Check
                        type='switch'
                        label='Richtext Option'
                        checked={isEnabledOptRichText}
                        onChange={handleOptRichText}
                        className='mx-2'
                    />
                </Col>
            </Row>
            {questions.map((q, qIndex) => (
                <div key={qIndex + q.question} className='question-section'>
                    <Form.Group className='mb-3'>
                        <Form.Label>Question {qIndex + 1}</Form.Label>
                        <Form.Control
                            type='text'
                            value={q.question}
                            placeholder='Enter the question'
                            onChange={e => handleQuestionChange(qIndex, e)}
                            className={isEnabledQRichText ? 'd-none' : ''}
                            required
                        />
                        <TinyMCEEditor
                            name={String(qIndex)}
                            initialValue={q.question}
                            onChange={handleRichQChange}
                            height={200}
                            className={isEnabledQRichText ? '' : 'd-none'}
                        />
                        {!q.question && (
                            <Form.Control.Feedback type='invalid'>Question is required!</Form.Control.Feedback>
                        )}
                    </Form.Group>
                    {q.options.map((option, optionIndex) => (
                        <Form.Group key={optionIndex + option} className='mb-2'>
                            <Form.Check
                                type='radio'
                                name={`answer${qIndex}`}
                                id={`option${qIndex}-${optionIndex}`}
                                className='d-flex align-items-center'
                                label={
                                    <div className='d-flex align-items-center ms-2'>
                                        <div>
                                            <Form.Control
                                                type='text'
                                                value={option}
                                                onChange={e => handleOptionChange(qIndex, optionIndex, e)}
                                                className={isEnabledOptRichText ? 'd-none' : ''}
                                                required
                                            />
                                            <TinyMCEEditor
                                                name={`${qIndex}-${optionIndex}`}
                                                initialValue={option}
                                                onChange={handleRichOptChange}
                                                height={200}
                                                width={500}
                                                className={isEnabledOptRichText ? '' : 'd-none'}
                                                toolbar='undo redo | blocks | bold italic forecolor | removeformat'
                                            />
                                            {!option && isEnabledOptRichText && (
                                                <Form.Control.Feedback type='invalid'>
                                                    Option is required!
                                                </Form.Control.Feedback>
                                            )}
                                        </div>
                                        <FaTrash
                                            className='text-danger cursor-pointer ms-3'
                                            size={20}
                                            onClick={() => removeOption(qIndex, optionIndex)}
                                        />
                                    </div>
                                }
                                checked={option === q.answer}
                                onChange={() => handleOptionCheck(qIndex, optionIndex)}
                                required
                            />
                        </Form.Group>
                    ))}

                    <Button variant='primary' onClick={() => addOption(qIndex)}>
                        Add Option
                    </Button>
                    <div className='text-end'>
                        <Button variant='danger' className='my-2' onClick={() => removeQuestion(qIndex)}>
                            Remove Question
                        </Button>
                    </div>
                </div>
            ))}

            <Button variant='success' className='my-2' onClick={addQuestion}>
                Add Question
            </Button>
        </>
    );
};

export default QuestionsEditor;

export interface QuestionsEditorProps {
    initialQuestions: IQuestion[];
    handleQuestions: (questions: IQuestion[]) => void;
}

export type QuestionProperty = 'question' | 'options' | 'answer';
