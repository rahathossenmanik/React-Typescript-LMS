import {Button, Container} from 'react-bootstrap';
import {useNavigate} from 'react-router-dom';
import {useEffect, useState} from 'react';
import {ICourse} from '../../interfaces/ICourse';
import {COURSE_API} from '../../constants/api/courseEndpoints';
import LoadingPage from '../../components/data/LoadingPage';
import CourseGrid from '../../components/section/CourseGrid';
import {IPaginatedResult} from '../../interfaces/IPaginatedResult';
import useAPI from '../../hooks/useAPI';

const CourseSection = () => {
    const {get, isLoading} = useAPI();
    const navigate = useNavigate();
    const [courses, setCourses] = useState<ICourse[]>([]);

    useEffect(() => {
        const getArticleList = async () => {
            const res = await get<IPaginatedResult<ICourse>>(COURSE_API.get_paginated_catalog_for_user(1, 4));
            res && setCourses(res?.data);
        };

        getArticleList();
    }, []);

    const onNavigateCatalog = () => {
        navigate('/course/my-courses');
    };

    if (isLoading) return <LoadingPage />;
    return (
        <Container className='my-3' id='courses'>
            <h1 className='text-center text-decoration-underline mt-5'>My Courses</h1>
            <CourseGrid courses={courses} hasButton />
            <div className='d-flex justify-content-center'>
                <Button variant='outline-primary' size='lg' className='mt-3 px-5' onClick={onNavigateCatalog}>
                    View All
                </Button>
            </div>
        </Container>
    );
};

export default CourseSection;
