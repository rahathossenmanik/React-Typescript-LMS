import {Container} from 'react-bootstrap';
import {useEffect, useState} from 'react';
import {IQuiz} from '../../interfaces/IQuiz';
import {QUIZ_API} from '../../constants/api/quizEndpoints';
import ListPagination from '../../components/data/ListPagination';
import LoadingPage from '../../components/data/LoadingPage';
import QuizGrid from '../../components/section/QuizGrid';
import {IPaginatedResult} from '../../interfaces/IPaginatedResult';
import useAPI from '../../hooks/useAPI';

const MyQuizzes = () => {
    const {get, isLoading} = useAPI();
    const [quizzes, setQuizzes] = useState<IQuiz[]>([]);

    const [page, setPage] = useState<number>(1);
    const [perPage, setPerPage] = useState<number>(12);
    const [totalCount, setTotalCount] = useState<number>(0);

    useEffect(() => {
        const getArticleList = async () => {
            const res = await get<IPaginatedResult<IQuiz>>(QUIZ_API.get_paginated_catalog_for_user(page, perPage));
            if (res) {
                setQuizzes(res?.data);
                setTotalCount(res?.totalCount);
            }
        };

        getArticleList();
    }, [page, perPage]);

    const onPageChange = (page: number) => setPage(page);

    const onPerPageChange = (perPage: number) => setPerPage(perPage);

    if (isLoading) return <LoadingPage />;
    return (
        <Container className='my-3'>
            <QuizGrid quizzes={quizzes} hasButton />
            <ListPagination
                page={page}
                perPage={perPage}
                totalCount={totalCount}
                onPageChange={onPageChange}
                onPerPageChange={onPerPageChange}
            />
        </Container>
    );
};

export default MyQuizzes;
