import {useParams} from 'react-router-dom';
import QuizExam from './QuizExam';

const OpenQuiz = () => {
    const params = useParams();
    const {quizId = ''} = params;

    return <QuizExam quizId={Number(quizId)} />;
};

export default OpenQuiz;
