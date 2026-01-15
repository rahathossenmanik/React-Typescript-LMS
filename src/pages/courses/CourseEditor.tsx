import {Form, Button, Row, Col, Container, Card} from 'react-bootstrap';
import {Level} from '../../constants/enum/level';
import Input from '../../components/form/Input';
import useForm from '../../hooks/useForm';
import {FormEvent, useEffect, useState} from 'react';
import SelectInput from '../../components/form/SelectInput';
import {useLocation, useNavigate} from 'react-router-dom';
import {RootState} from '../../store/store';
import {useSelector} from 'react-redux';
import {COURSE_API} from '../../constants/api/courseEndpoints';
import {ICourse, IModule} from '../../interfaces/ICourse';
import CourseIndexEditor from './CourseIndexEditor';
import useAPI from '../../hooks/useAPI';

const levelOptions = Object.values(Level).map(level => ({label: String(level), value: String(level)}));

const CourseEditor = () => {
    const navigate = useNavigate();
    const {post, put, isLoading} = useAPI();
    const location = useLocation();
    const {state: course} = location as {state: ICourse};

    const initialValues: Partial<ICourse> = {
        title: course?.title || '',
        level: course?.level || '',
        courseIndex: course?.courseIndex || []
    };
    const {title, level} = initialValues;

    const {values, isValid, handleChange} = useForm(initialValues);
    const [validated, setValidated] = useState(false);
    const [courseIndex, setCourseIndex] = useState<IModule[][]>(initialValues?.courseIndex as IModule[][]);
    const {user} = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        if (!course) {
            navigate('/course/new', {replace: true});
        }
    }, [course, navigate]);

    const handleIndex = (courseIndex: IModule[][]) => {
        setCourseIndex(courseIndex);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        const form = event.currentTarget;
        event.preventDefault();
        event.stopPropagation();
        const isValid = form.checkValidity() === true;
        setValidated(true);
        if (isValid) {
            await onSubmit();
        }
    };

    const onSubmit = async () => {
        if (isValid) {
            const counts = {
                Article: 0,
                Quiz: 0,
                Video: 0
            };

            courseIndex.forEach(week => {
                week.forEach(module => {
                    if (module.contentType in counts) {
                        counts[module.contentType]++;
                    }
                });
            });

            const payload = {
                ...values,
                courseIndex,
                timeline: courseIndex?.length || 0,
                courseId: course?.courseId || undefined,
                numArticles: counts?.Article,
                numQuizzes: counts?.Quiz,
                numVideos: counts?.Video,
                instructor: course?.instructor || user?._id,
                date: course?.date || new Date(),
                thumbnail: course?.thumbnail || 'https://via.placeholder.com/150x100'
            };

            const _id = course?._id;
            const res = _id ? await put(COURSE_API.edit(_id), payload) : await post(COURSE_API.create(), payload);
            res && navigate('/course/list');
        }
    };

    return (
        <Container className='my-3'>
            <Row>
                <Col xs='12' className='mt-3'>
                    <Card className='border-0'>
                        <Card.Body>
                            <Form noValidate validated={validated} onSubmit={handleSubmit}>
                                <Input
                                    name='title'
                                    label='Course Title'
                                    placeholder='Enter course title'
                                    initialValue={title}
                                    onChange={handleChange}
                                    isRequired
                                />

                                <Row>
                                    <Col md={6}>
                                        <SelectInput
                                            name='level'
                                            label='Level of Difficulty'
                                            options={levelOptions}
                                            initialValue={level}
                                            onChange={handleChange}
                                            isRequired
                                        />
                                    </Col>
                                </Row>

                                <h4>Course Index</h4>
                                <CourseIndexEditor initialIndex={courseIndex} handleIndex={handleIndex} />

                                <Row className='mt-3'>
                                    <Button
                                        type='submit'
                                        variant='primary'
                                        size='lg'
                                        className='mt-5'
                                        // onClick={onSubmit}
                                        disabled={isLoading}
                                    >
                                        Save Course
                                    </Button>
                                </Row>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default CourseEditor;
