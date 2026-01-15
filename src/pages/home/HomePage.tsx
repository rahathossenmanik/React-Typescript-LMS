import ArticleSection from './ArticleSection';
import CourseSection from './CourseSection';
import IntroSection from './IntroSection';
import QuizSection from './QuizSection';

const HomePage = () => {
    return (
        <>
            <IntroSection />
            <CourseSection />
            <ArticleSection />
            <QuizSection />
        </>
    );
};

export default HomePage;
