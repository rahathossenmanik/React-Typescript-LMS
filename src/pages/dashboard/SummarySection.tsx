import {useEffect, useState} from 'react';
import {Card, Container, Row, Col} from 'react-bootstrap';
import {IDashboardSummary} from '../../interfaces/IDashboardSummary';
import {ANALYTICS_API} from '../../constants/api/analyticsEndpoints';
import LoadingPage from '../../components/data/LoadingPage';
import {FaBook, FaBookOpen, FaCheck, FaCheckSquare, FaFileAlt, FaTimes, FaVideo} from 'react-icons/fa';
import {IconType} from 'react-icons';
import useAPI from '../../hooks/useAPI';

const SummarySection = () => {
    const {get, isLoading} = useAPI();
    const [summary, setSummary] = useState<IDashboardSummary>({} as IDashboardSummary);

    useEffect(() => {
        const getDashboardSummary = async () => {
            const res = await get<IDashboardSummary>(ANALYTICS_API.get_dashboard_summary());
            res && setSummary(res);
        };

        getDashboardSummary();
    }, []);

    if (isLoading) return <LoadingPage />;
    return (
        <Container className='mt-5'>
            <Row>
                {cards?.map(({label, field, Icon, iconClass}) => (
                    <Col key={field} xxl={3} xl={4} lg={6} className='mb-4 d-flex'>
                        <Card className='flex-fill text-center border-0 shadow'>
                            <Card.Body className='p-2'>
                                <Row className='justify-content-between align-items-center mx-0 py-2'>
                                    <Col
                                        className={`col-auto d-flex justify-content-center align-items-center rounded-circle ${iconClass} p-3`}
                                        style={{height: '72px', width: '72px'}}
                                    >
                                        <Icon size={36} />
                                    </Col>
                                    <Col className='col-auto d-flex flex-column justify-content-center align-items-center p-3'>
                                        <h3>{summary[field]}</h3>
                                        <p className='m-0'>{label}</p>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default SummarySection;

const cards: {
    label: string;
    field: keyof IDashboardSummary;
    Icon: IconType;
    iconClass: string;
}[] = [
    {
        label: 'Total Courses',
        field: 'totalCourses',
        Icon: FaBook,
        iconClass: 'bg-success text-white'
    },
    {
        label: 'Total Quizzes',
        field: 'totalQuizzes',
        Icon: FaCheckSquare,
        iconClass: 'bg-warning'
    },
    {
        label: 'Total Videos',
        field: 'totalVideos',
        Icon: FaVideo,
        iconClass: 'bg-danger text-white'
    },
    {
        label: 'Total Articles',
        field: 'totalArticles',
        Icon: FaFileAlt,
        iconClass: 'bg-primary text-white'
    },
    {
        label: 'Enrolled Courses',
        field: 'enrolledCourses',
        Icon: FaBookOpen,
        iconClass: 'bg-warning'
    },
    {
        label: 'Attended Quizzes',
        field: 'attendedQuizzes',
        Icon: FaCheckSquare,
        iconClass: 'bg-primary text-white'
    },
    {
        label: 'Passed Quizzes',
        field: 'passedQuizzes',
        Icon: FaCheck,
        iconClass: 'bg-success text-white'
    },
    {
        label: 'Failed Quizzes',
        field: 'failedQuizzes',
        Icon: FaTimes,
        iconClass: 'bg-danger text-white'
    }
];
