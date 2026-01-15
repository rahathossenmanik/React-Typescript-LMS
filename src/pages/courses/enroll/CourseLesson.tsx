import {useOutletContext} from 'react-router-dom';
import {CONTENT_TYPE} from '../../../constants/enum/contentType';
import CourseArticle from './CourseArticle';
import CourseVideo from './CourseVideo';
import CourseQuiz from './CourseQuiz';
import ErrorFallback from '../../errors/ErrorFallback';

const CourseLesson = () => {
    const {contentType, contentId}: ICourseLessonContext = useOutletContext();

    switch (contentType) {
        case CONTENT_TYPE.Article:
            return <CourseArticle articleId={contentId} />;
        case CONTENT_TYPE.Video:
            return <CourseVideo videoId={contentId} />;
        case CONTENT_TYPE.Quiz:
            return <CourseQuiz quizId={contentId} />;
        default:
            return <ErrorFallback />;
    }
};

export default CourseLesson;

export interface ICourseLessonContext {
    contentType: CONTENT_TYPE;
    contentId: number;
}
