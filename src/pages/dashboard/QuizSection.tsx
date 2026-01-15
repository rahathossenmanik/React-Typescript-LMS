import {Button, Container} from 'react-bootstrap';
import {useNavigate} from 'react-router-dom';
import {useEffect, useState} from 'react';
import {IQuiz} from '../../interfaces/IQuiz';
import {QUIZ_API} from '../../constants/api/quizEndpoints';
import LoadingPage from '../../components/data/LoadingPage';
import QuizGrid from '../../components/section/QuizGrid';
import {IPaginatedResult} from '../../interfaces/IPaginatedResult';
import useAPI from '../../hooks/useAPI';

const QuizSection = () => {
    const {get, isLoading} = useAPI();
    const navigate = useNavigate();
    const [quizzes, setQuizzes] = useState<IQuiz[]>([]);

    useEffect(() => {
        const getArticleList = async () => {
            const res = await get<IPaginatedResult<IQuiz>>(QUIZ_API.get_paginated_catalog_for_user(1, 4));
            res && setQuizzes(res?.data);
        };

        getArticleList();
    }, []);

    const onNavigateCatalog = () => {
        navigate('/quiz/my-quizzes');
    };

    if (isLoading) return <LoadingPage />;
    return (
        <Container className='my-3' id='quizzes'>
            <h1 className='text-center text-decoration-underline mt-5'>My Quizzes</h1>
            <QuizGrid quizzes={quizzes} hasButton />
            <div className='d-flex justify-content-center'>
                <Button variant='outline-primary' size='lg' className='mt-3 px-5' onClick={onNavigateCatalog}>
                    View All
                </Button>
            </div>
        </Container>
    );
};

export default QuizSection;
