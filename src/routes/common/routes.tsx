import {Navigate} from 'react-router-dom';
import CourseCatalog from '../../pages/courses/CourseCatalog';
import ArticleCatalog from '../../pages/articles/ArticleCatalog';
import QuizCatalog from '../../pages/quizzes/QuizCatalog';
import {IRoute} from '../../interfaces/IRoute';
import ViewArticle from '../../pages/articles/ViewArticle';
import PreviewCourse from '../../pages/courses/PreviewCourse';

export const commonRoutes: IRoute[] = [
    {path: '/dashboard', element: <Navigate to='/' replace />, title: ''},
    {path: '/home', element: <Navigate to='/' replace />, title: ''},
    {path: '/courses', element: <CourseCatalog />, title: 'Courses'},
    {path: '/course/preview/:courseId', element: <PreviewCourse />, title: 'Preview Course'},
    {path: '/articles', element: <ArticleCatalog />, title: 'Articles'},
    {path: '/article/view/:articleId', element: <ViewArticle />, title: 'Read Article'},
    {path: '/quizzes', element: <QuizCatalog />, title: 'Quizzes'}
];
