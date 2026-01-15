import {PERMISSIONS} from '../../constants/json/permissions';
import {IRoute} from '../../interfaces/IRoute';
import MyQuizzes from '../../pages/quizzes/MyQuizzes';
import OpenQuiz from '../../pages/quizzes/OpenQuiz';
import QuizEditor from '../../pages/quizzes/QuizEditor';
import QuizList from '../../pages/quizzes/QuizList';

export const quizRoutes: IRoute[] = [
    {
        path: 'list',
        element: <QuizList />,
        title: 'Quiz List',
        roles: PERMISSIONS.Quiz.List
    },
    {
        path: 'new',
        element: <QuizEditor />,
        title: 'New Quiz',
        roles: PERMISSIONS.Quiz.Create
    },
    {
        path: 'update/:quizId',
        element: <QuizEditor />,
        title: 'Update Quiz',
        roles: PERMISSIONS.Quiz.Update
    },
    {
        path: 'exam/:quizId',
        element: <OpenQuiz />,
        title: 'Quiz Exam',
        roles: PERMISSIONS.Quiz.Exam
    },
    {
        path: 'my-quizzes',
        element: <MyQuizzes />,
        title: 'My Quizzes',
        roles: PERMISSIONS.Quiz.MyQuiz
    }
];
