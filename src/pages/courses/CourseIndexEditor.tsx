import {Button, Col, Form, Row} from 'react-bootstrap';
import {useEffect, useState} from 'react';
import {FaTrash} from 'react-icons/fa';
import {IModule} from '../../interfaces/ICourse';
import {IArticle} from '../../interfaces/IArticle';
import {ARTICLE_API} from '../../constants/api/articleEndpoints';
import {IQuiz} from '../../interfaces/IQuiz';
import {QUIZ_API} from '../../constants/api/quizEndpoints';
import {IVideo} from '../../interfaces/IVideo';
import {VIDEO_API} from '../../constants/api/videoEndpoints';
import {CONTENT_TYPE} from '../../constants/enum/contentType';
import LoadingPage from '../../components/data/LoadingPage';
import useAPI from '../../hooks/useAPI';

const contentTypeOptions = Object.values(CONTENT_TYPE).map(level => ({label: String(level), value: String(level)}));

const CourseIndexEditor = (props: CourseIndexEditorProps) => {
    const {initialIndex, handleIndex} = props;
    const {get, isLoading} = useAPI();
    const [courseIndex, setCourseIndex] = useState<IModule[][]>(initialIndex);
    const [articles, setArticles] = useState<IArticle[]>([]);
    const [quizzes, setQuizzes] = useState<IQuiz[]>([]);
    const [videos, setVideos] = useState<IVideo[]>([]);

    useEffect(() => {
        getArticleList();
        getQuizList();
        getVideoList();
    }, []);

    const getArticleList = async () => {
        const res = await get<IArticle[]>(ARTICLE_API.get_list());
        res && setArticles(res);
    };

    const getQuizList = async () => {
        const res = await get<IQuiz[]>(QUIZ_API.get_list());
        res && setQuizzes(res);
    };

    const getVideoList = async () => {
        const res = await get<IVideo[]>(VIDEO_API.get_list());
        res && setVideos(res);
    };

    useEffect(() => {
        handleIndex(courseIndex);
    }, [courseIndex]);

    // Function to handle module type changes
    const handleModuleTypeChange = (wIndex: number, mIndex: number, e: React.ChangeEvent<HTMLSelectElement>) => {
        const {value} = e.target;
        const newIndex = [...courseIndex];
        newIndex[wIndex][mIndex].contentType = value as CONTENT_TYPE;
        setCourseIndex(newIndex);
    };

    // Function to handle module type changes
    const handleModuleContentChange = (wIndex: number, mIndex: number, e: React.ChangeEvent<HTMLSelectElement>) => {
        const {value} = e.target;
        const newIndex = [...courseIndex];
        newIndex[wIndex][mIndex].contentId = value as any;
        setCourseIndex(newIndex);
    };

    // Function to add a week
    const addWeek = () => {
        setCourseIndex([...courseIndex, [{} as IModule]]);
    };

    // Function to remove a week
    const removeWeek = (wIndex: number) => {
        const newIndex = courseIndex.filter((_, i) => i !== wIndex);
        setCourseIndex(newIndex);
    };

    // Function to add a module
    const addModule = (wIndex: number) => {
        const newIndex = [...courseIndex];
        newIndex[wIndex].push({} as IModule);
        setCourseIndex(newIndex);
    };

    // Function to remove a module
    const removeModule = (wIndex: number, mIndex: number) => {
        const newIndex = [...courseIndex];
        newIndex[wIndex] = newIndex[wIndex].filter((_, i) => i !== mIndex);
        setCourseIndex(newIndex);
    };

    const getContentOptions = (contentType: CONTENT_TYPE) => {
        switch (contentType) {
            case CONTENT_TYPE.Article:
                return articles?.map(article => ({value: article?._id, label: article?.title, ...article}));

            case CONTENT_TYPE.Quiz:
                return quizzes?.map(quiz => ({value: quiz?._id, label: quiz?.title, ...quiz}));

            case CONTENT_TYPE.Video:
                return videos?.map(video => ({value: video?._id, label: video?.title, ...video}));

            default:
                return [];
        }
    };

    if (isLoading) return <LoadingPage />;
    return (
        <>
            {courseIndex.map((week, wIndex) => (
                <div key={wIndex}>
                    <h5 className='my-3'>Week {wIndex + 1}</h5>
                    {week.map((module, mIndex) => (
                        <Row key={wIndex + '-' + mIndex} className='align-items-center'>
                            <Col className='my-2'>
                                <Form.Select
                                    value={module?.contentType || ''}
                                    onChange={e => handleModuleTypeChange(wIndex, mIndex, e)}
                                    required
                                >
                                    <option value='' disabled>
                                        Please select...
                                    </option>
                                    {contentTypeOptions?.map((option, i) => (
                                        <option key={option?.value + '' + i} value={option?.value}>
                                            {option?.label}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Col>
                            <Col md={8} className='my-2'>
                                <Form.Select
                                    value={String(module?.contentId)}
                                    onChange={e => handleModuleContentChange(wIndex, mIndex, e)}
                                    disabled={!module?.contentType}
                                    required
                                >
                                    <option value=''>Please select...</option>
                                    {getContentOptions(module?.contentType)?.map((option, i) => (
                                        <option key={option?.value + '' + i} value={option?.value}>
                                            {option?.label}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Col>
                            <Col className='my-2'>
                                <FaTrash
                                    className='text-danger cursor-pointer ms-3'
                                    size={20}
                                    onClick={() => removeModule(wIndex, mIndex)}
                                />
                            </Col>
                        </Row>
                    ))}

                    <Button variant='primary' onClick={() => addModule(wIndex)}>
                        Add Module
                    </Button>
                    <div className='text-end'>
                        <Button variant='danger' className='my-2' onClick={() => removeWeek(wIndex)}>
                            Remove Week
                        </Button>
                    </div>
                </div>
            ))}

            <Button variant='success' className='my-2' onClick={addWeek}>
                Add Week
            </Button>
        </>
    );
};

export default CourseIndexEditor;

export interface CourseIndexEditorProps {
    initialIndex: IModule[][];
    handleIndex: (courseIndex: IModule[][]) => void;
}
