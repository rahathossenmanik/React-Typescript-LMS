import {useNavigate} from 'react-router-dom';
import TabularListPage from '../../components/data/TabularListPage';
import {FaBan, FaEye, FaPen, FaTrash, FaUndoAlt} from 'react-icons/fa';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {IArticle} from '../../interfaces/IArticle';
import ConfirmationAlert from '../../components/helper/ConfirmationAlert';
import {ARTICLE_API} from '../../constants/api/articleEndpoints';
import {ListPaginationProps} from '../../components/data/ListPagination';
import LoadingPage from '../../components/data/LoadingPage';
import {Column} from '../../components/data/DataTable';
import {useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {Role} from '../../constants/enum/roles';
import {toPascalCase} from '../../helpers/stringHelper';
import {IPaginatedResult} from '../../interfaces/IPaginatedResult';
import useAPI from '../../hooks/useAPI';

const ArticleList = () => {
    const navigate = useNavigate();
    const {get, post, del, isLoading} = useAPI();
    const {
        auth: {
            user: {role}
        }
    } = useSelector((state: RootState) => state);
    const [articles, setArticles] = useState<IArticle[]>([]);

    const [page, setPage] = useState<number>(1);
    const [perPage, setPerPage] = useState<number>(12);
    const [totalCount, setTotalCount] = useState<number>(0);
    const [query, setQuery] = useState<string>('');
    const [showAlert, setShowAlert] = useState(false);
    const [selectedId, setSelectedId] = useState<string>('');
    const [operation, setOperation] = useState<'delete' | 'block' | 'unblock'>('delete');

    useEffect(() => {
        getArticleList();
    }, [page, perPage, query]);

    const getArticleList = async () => {
        const res = await get<IPaginatedResult<IArticle>>(ARTICLE_API.get_paginated_list(page, perPage, query));
        if (res) {
            setArticles(res?.data);
            setTotalCount(res?.totalCount);
        }
    };

    const columns: Column<IArticle>[] = [
        {title: '#Id', field: 'articleId'},
        {title: 'Title', field: 'title'},
        {
            title: 'Author',
            render: row => <>{row?.author?.name}</>
        },
        {
            title: 'Date',
            render: row => <>{new Date(row?.date).toLocaleDateString()}</>
        },
        {
            title: 'Status',
            render: row =>
                row?.status === 'Blocked' ? (
                    <span className='text-danger'>Blocked</span>
                ) : (
                    <>{row?.status || 'Active'}</>
                )
        },
        {
            title: 'Action',
            render: row => (
                <>
                    <FaEye size={20} className='cursor-pointer mx-1' onClick={() => onViewArticle(row?.articleId)} />
                    <FaPen
                        size={20}
                        className='text-warning cursor-pointer mx-1'
                        onClick={() => onUpdateArticle(row)}
                    />
                    {[Role.Moderator, Role.Admin, Role.SuperAdmin].includes(role as Role) &&
                        (row?.status === 'Blocked' ? (
                            <FaUndoAlt
                                size={20}
                                className='text-success cursor-pointer mx-1'
                                onClick={() => handleDangerOperation(row, 'unblock')}
                            />
                        ) : (
                            <FaBan
                                size={20}
                                className='text-danger cursor-pointer mx-1'
                                onClick={() => handleDangerOperation(row, 'block')}
                            />
                        ))}
                    {role !== Role.Moderator && (
                        <FaTrash
                            size={20}
                            className='text-danger cursor-pointer mx-1'
                            onClick={() => handleDangerOperation(row, 'delete')}
                        />
                    )}
                </>
            )
        }
    ];

    const onPageChange = useCallback((page: number) => setPage(page), []);

    const onPerPageChange = useCallback((perPage: number) => setPerPage(perPage), []);

    const onSearch = (value: string) => {
        setQuery(value);
    };

    const onNewArticle = () => {
        navigate(`/article/new`);
    };

    const onViewArticle = (articleId: number) => {
        navigate(`/article/view/${articleId}`);
    };

    const onUpdateArticle = (article: IArticle) => {
        navigate(`/article/update/${article?.articleId || ''}`, {state: article});
    };

    const pagination: ListPaginationProps = useMemo(() => {
        return {
            page,
            perPage,
            totalCount,
            onPageChange,
            onPerPageChange
        };
    }, [page, perPage, totalCount, onPageChange, onPerPageChange]);

    const onConfirmOperation = async () => {
        let res;
        if (operation === 'delete') res = await del(ARTICLE_API.delete(selectedId));
        if (operation === 'block') res = await post(ARTICLE_API.block(selectedId));
        if (operation === 'unblock') res = await post(ARTICLE_API.unblock(selectedId));
        if (res) {
            getArticleList();
            setSelectedId('');
        }
    };

    const handleDangerOperation = (article: IArticle, op: 'delete' | 'block' | 'unblock') => {
        setSelectedId(article?._id || '');
        setOperation(op);
        handleShow();
    };

    const handleConfirm = async () => {
        await onConfirmOperation();
        handleClose();
    };

    const handleClose = () => {
        setShowAlert(false);
        setSelectedId('');
    };

    const handleShow = () => setShowAlert(true);

    if (isLoading) return <LoadingPage />;
    return (
        <>
            <TabularListPage
                data={articles}
                columns={columns}
                title='Article'
                onSearch={onSearch}
                onNew={onNewArticle}
                pagination={pagination}
            />

            <ConfirmationAlert
                show={showAlert}
                handleClose={handleClose}
                handleConfirm={handleConfirm}
                title={`${toPascalCase(operation)}?`}
                message={`Are you sure to ${operation} article?`}
                confirmText={toPascalCase(operation)}
                confirmButtonVariant='danger'
            />
        </>
    );
};

export default ArticleList;
