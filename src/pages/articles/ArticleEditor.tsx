import {Button, Card, Col, Container, Row} from 'react-bootstrap';
import {useLocation, useNavigate} from 'react-router-dom';
import TinyMCEEditor from '../../components/editor/TinyMCEEditor';
import Input from '../../components/form/Input';
import useForm from '../../hooks/useForm';
import {useEffect} from 'react';
import {ARTICLE_API} from '../../constants/api/articleEndpoints';
import {useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {IArticle} from '../../interfaces/IArticle';
import useAPI from '../../hooks/useAPI';
import {useToaster} from '../../contexts/ToasterContext';

const ArticleEditor = () => {
    const location = useLocation();
    const {state: article} = location as {state: IArticle};

    const initialValues = {title: article?.title || '', content: article?.content || '<p></p>'};
    const {values, isValid, handleChange} = useForm(initialValues);
    const navigate = useNavigate();
    const {post, put, isLoading} = useAPI();
    const {showToaster} = useToaster();
    const {user} = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        if (!article) {
            navigate('/article/new', {replace: true});
        }
    }, [article, navigate]);

    const onSubmit = async () => {
        if (values?.content?.length < 100) {
            showToaster('error', 'Content must be minimum 100 characters!');
        } else if (values?.title.trim() === '') {
            showToaster('error', 'Article Title is required!');
        } else if (isValid) {
            const payload = {
                ...values,
                articleId: article?.articleId || undefined,
                author: article?.author || user?._id,
                date: article?.date || new Date(),
                thumbnail: article?.thumbnail || 'https://via.placeholder.com/150x100'
            };
            const _id = article?._id;

            const res = _id ? await put(ARTICLE_API.edit(_id), payload) : await post(ARTICLE_API.create(), payload);
            res && navigate('/article/list');
        }
    };

    return (
        <Container className='my-3'>
            <Row>
                <Col xs='12' className='mt-3'>
                    <Card className='border-0'>
                        <Card.Body>
                            <Row>
                                <Input
                                    name='title'
                                    label='Article Title'
                                    initialValue={initialValues.title}
                                    onChange={handleChange}
                                    size='lg'
                                    isRequired
                                ></Input>
                            </Row>
                            <TinyMCEEditor
                                name='content'
                                initialValue={initialValues.content}
                                onChange={handleChange}
                            />
                            <Row className='mt-3'>
                                <Button
                                    variant='primary'
                                    size='lg'
                                    className='mt-5'
                                    onClick={onSubmit}
                                    disabled={isLoading}
                                >
                                    Save Article
                                </Button>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default ArticleEditor;
