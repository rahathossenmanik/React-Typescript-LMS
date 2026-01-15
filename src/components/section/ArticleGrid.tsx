import {Button, Card, Col, Row} from 'react-bootstrap';
import {FaCalendar, FaUserTie} from 'react-icons/fa';
import {useNavigate} from 'react-router-dom';
import {IArticle} from '../../interfaces/IArticle';
import NoDataCard from '../data/NoDataCard';

const ArticleGrid = (props: ArticleGridProps) => {
    const {articles, hasButton} = props;
    const navigate = useNavigate();

    const getExcerpt = (article: string) => {
        return article?.slice(0, 150) + '...';
    };

    const onViewArticle = (articleId: number) => {
        navigate(`/article/view/${articleId}`);
    };

    if (articles?.length === 0) return <NoDataCard />;
    return (
        <Row className='justify-content-between grid-section'>
            {articles?.map(article => (
                <Col key={article?.articleId} xl='3' lg='4' md='6' sm='12' className='mt-3 d-flex'>
                    <Card className='flex-fill border-0 shadow'>
                        <Card.Img variant='top' src={article?.thumbnail || 'https://via.placeholder.com/150x100'} />
                        <Card.Body className='d-flex flex-column justify-content-between'>
                            <div>
                                <Card.Title>{article?.title}</Card.Title>
                                <Card.Subtitle className='mt-1 text-muted'>
                                    <FaCalendar />
                                    {` ${new Date(article?.date).toLocaleDateString()} . `}
                                    <FaUserTie />
                                    {` ${article?.author?.name}`}
                                </Card.Subtitle>
                                <Card.Text
                                    className='my-3'
                                    dangerouslySetInnerHTML={{__html: getExcerpt(article?.content) || ''}}
                                />
                            </div>
                            {hasButton && (
                                <Button variant='outline-primary' onClick={() => onViewArticle(article?.articleId)}>
                                    Read Now
                                </Button>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            ))}
            <Col className='d-flex flex-auto'></Col>
        </Row>
    );
};

export default ArticleGrid;

export interface ArticleGridProps {
    articles: IArticle[];
    hasButton?: boolean;
}
