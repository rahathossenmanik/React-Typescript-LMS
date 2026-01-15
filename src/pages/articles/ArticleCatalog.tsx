import {Container} from 'react-bootstrap';
import {useEffect, useState} from 'react';
import {IArticle} from '../../interfaces/IArticle';
import {ARTICLE_API} from '../../constants/api/articleEndpoints';
import ArticleGrid from '../../components/section/ArticleGrid';
import ListPagination from '../../components/data/ListPagination';
import LoadingPage from '../../components/data/LoadingPage';
import {IPaginatedResult} from '../../interfaces/IPaginatedResult';
import useAPI from '../../hooks/useAPI';

const ArticleCatalog = () => {
    const {get, isLoading} = useAPI();
    const [articles, setArticles] = useState<IArticle[]>([]);

    const [page, setPage] = useState<number>(1);
    const [perPage, setPerPage] = useState<number>(12);
    const [totalCount, setTotalCount] = useState<number>(0);

    useEffect(() => {
        const getArticleList = async () => {
            const res = await get<IPaginatedResult<IArticle>>(ARTICLE_API.get_paginated_catalog(page, perPage));
            if (res) {
                setArticles(res?.data);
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
            <ArticleGrid articles={articles} hasButton />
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

export default ArticleCatalog;
