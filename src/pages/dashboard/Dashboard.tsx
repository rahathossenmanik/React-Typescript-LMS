import ArticleSection from './ArticleSection';
import CourseSection from './CourseSection';
import SummarySection from './SummarySection';
import QuizSection from './QuizSection';

const AdminDashboard = () => {
    return (
        <>
            <SummarySection />
            <CourseSection />
            <QuizSection />
            <ArticleSection />
        </>
    );
};

export default AdminDashboard;
