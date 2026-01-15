import {Card, Col, Container, Row} from 'react-bootstrap';
import {FaCalendar, FaUserTie} from 'react-icons/fa';
import {useParams} from 'react-router-dom';
import {sanitizeHtml} from '../../helpers/editorHelper';
import {useEffect, useState} from 'react';
import {IArticle} from '../../interfaces/IArticle';
import {ARTICLE_API} from '../../constants/api/articleEndpoints';
import LoadingPage from '../../components/data/LoadingPage';
import useAPI from '../../hooks/useAPI';

const ViewArticle = () => {
    const params = useParams();
    const {articleId = ''} = params;
    const {get, isLoading} = useAPI();
    const [article, setArticle] = useState<IArticle>({} as IArticle);

    useEffect(() => {
        const getArticleByArticleId = async () => {
            const res = await get<IArticle>(ARTICLE_API.get_by_article_id(articleId));
            res && setArticle(res);
        };

        getArticleByArticleId();
    }, []);

    if (isLoading) return <LoadingPage />;
    return (
        <Container className='my-3'>
            <Row>
                <Col xs='12' className='mt-3'>
                    <Card className='border-0'>
                        <Card.Body>
                            <Card.Title>
                                <h1>{article?.title}</h1>
                            </Card.Title>
                            <Card.Subtitle className='mb-3 text-muted'>
                                <FaCalendar />
                                {` ${new Date(article?.date).toLocaleDateString()} . `}
                                <FaUserTie />
                                {` ${article?.author?.name}`}
                            </Card.Subtitle>
                            <Card.Text dangerouslySetInnerHTML={{__html: sanitizeHtml(article?.content || '')}} />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default ViewArticle;
