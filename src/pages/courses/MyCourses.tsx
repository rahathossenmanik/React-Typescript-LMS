import {Container} from 'react-bootstrap';
import {useEffect, useState} from 'react';
import {ICourse} from '../../interfaces/ICourse';
import {COURSE_API} from '../../constants/api/courseEndpoints';
import ListPagination from '../../components/data/ListPagination';
import LoadingPage from '../../components/data/LoadingPage';
import CourseGrid from '../../components/section/CourseGrid';
import {IPaginatedResult} from '../../interfaces/IPaginatedResult';
import useAPI from '../../hooks/useAPI';

const MyCourses = () => {
    const {get, isLoading} = useAPI();
    const [courses, setCourses] = useState<ICourse[]>([]);

    const [page, setPage] = useState<number>(1);
    const [perPage, setPerPage] = useState<number>(12);
    const [totalCount, setTotalCount] = useState<number>(0);

    useEffect(() => {
        const getArticleList = async () => {
            const res = await get<IPaginatedResult<ICourse>>(COURSE_API.get_paginated_catalog_for_user(page, perPage));
            if (res) {
                setCourses(res?.data);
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
            <CourseGrid courses={courses} hasButton />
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

export default MyCourses;
