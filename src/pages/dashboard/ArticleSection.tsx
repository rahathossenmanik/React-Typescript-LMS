import {Button, Container} from 'react-bootstrap';
import {useNavigate} from 'react-router-dom';
import {useEffect, useState} from 'react';
import {IArticle} from '../../interfaces/IArticle';
import {ARTICLE_API} from '../../constants/api/articleEndpoints';
import ArticleGrid from '../../components/section/ArticleGrid';
import LoadingPage from '../../components/data/LoadingPage';
import {IPaginatedResult} from '../../interfaces/IPaginatedResult';
import useAPI from '../../hooks/useAPI';

const ArticleSection = () => {
    const {get, isLoading} = useAPI();
    const navigate = useNavigate();
    const [articles, setArticles] = useState<IArticle[]>([]);

    useEffect(() => {
        const getArticleList = async () => {
            const res = await get<IPaginatedResult<IArticle>>(ARTICLE_API.get_paginated_catalog(1, 4));
            res && setArticles(res?.data);
        };

        getArticleList();
    }, []);

    const onNavigateCatalog = () => {
        navigate('/articles');
    };

    if (isLoading) return <LoadingPage />;
    return (
        <Container className='my-3' id='articles'>
            <h1 className='text-center text-decoration-underline mt-5'>Read Articles</h1>
            <ArticleGrid articles={articles} hasButton />
            <div className='d-flex justify-content-center'>
                <Button variant='outline-primary' size='lg' className='mt-3 px-5' onClick={onNavigateCatalog}>
                    View All
                </Button>
            </div>
        </Container>
    );
};

export default ArticleSection;
