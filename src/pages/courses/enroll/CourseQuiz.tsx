import QuizExam from '../../quizzes/QuizExam';

const CourseQuiz = (props: CourseQuizProps) => {
    const {quizId} = props;

    return <QuizExam quizId={Number(quizId)} />;
};

export default CourseQuiz;

export interface CourseQuizProps {
    quizId: number;
}
