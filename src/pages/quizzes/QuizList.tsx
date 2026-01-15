import {useNavigate} from 'react-router-dom';
import TabularListPage from '../../components/data/TabularListPage';
import {FaBan, FaEye, FaPen, FaTrash, FaUndoAlt} from 'react-icons/fa';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {IQuiz} from '../../interfaces/IQuiz';
import ConfirmationAlert from '../../components/helper/ConfirmationAlert';
import {QUIZ_API} from '../../constants/api/quizEndpoints';
import {ListPaginationProps} from '../../components/data/ListPagination';
import LoadingPage from '../../components/data/LoadingPage';
import {Column} from '../../components/data/DataTable';
import {useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {Role} from '../../constants/enum/roles';
import {toPascalCase} from '../../helpers/stringHelper';
import {IPaginatedResult} from '../../interfaces/IPaginatedResult';
import {formatTimeToMinute} from '../../helpers/commonHelper';
import useAPI from '../../hooks/useAPI';

const QuizList = () => {
    const {get, post, del, isLoading} = useAPI();
    const navigate = useNavigate();
    const {
        auth: {
            user: {role}
        }
    } = useSelector((state: RootState) => state);
    const [quizzes, setQuizzes] = useState<IQuiz[]>([]);

    const [page, setPage] = useState<number>(1);
    const [perPage, setPerPage] = useState<number>(12);
    const [totalCount, setTotalCount] = useState<number>(0);
    const [query, setQuery] = useState<string>('');
    const [showAlert, setShowAlert] = useState(false);
    const [selectedId, setSelectedId] = useState<string>('');
    const [operation, setOperation] = useState<'delete' | 'block' | 'unblock'>('delete');

    useEffect(() => {
        getQuizList();
    }, [page, perPage, query]);

    const getQuizList = async () => {
        const res = await get<IPaginatedResult<IQuiz>>(QUIZ_API.get_paginated_list(page, perPage, query));
        if (res) {
            setQuizzes(res?.data);
            setTotalCount(res?.totalCount);
        }
    };

    const columns: Column<IQuiz>[] = [
        {title: '#Id', field: 'quizId'},
        {title: 'Title', field: 'title'},
        {title: 'Count', field: 'numQuestions'},
        {title: 'Level', field: 'level'},
        {title: 'Time', render: row => formatTimeToMinute(row?.timeLimit)},
        {
            title: 'Pass Grade',
            render: row => <>{`${row?.passGrade} %`}</>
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
                    <FaEye size={20} className='cursor-pointer mx-1' onClick={() => onViewQuiz(row?.quizId)} />
                    <FaPen size={20} className='text-warning cursor-pointer mx-1' onClick={() => onUpdateQuiz(row)} />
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

    const onNewQuiz = () => {
        navigate(`/quiz/new`);
    };

    const onViewQuiz = (quizId: number) => {
        navigate(`/quiz/exam/${quizId}`);
    };

    const onUpdateQuiz = (quiz: IQuiz) => {
        navigate(`/quiz/update/${quiz?.quizId || ''}`, {state: quiz});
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
        if (operation === 'delete') res = await del(QUIZ_API.delete(selectedId));
        if (operation === 'block') res = await post(QUIZ_API.block(selectedId));
        if (operation === 'unblock') res = await post(QUIZ_API.unblock(selectedId));
        if (res) {
            getQuizList();
            setSelectedId('');
        }
    };

    const handleDangerOperation = (quiz: IQuiz, op: 'delete' | 'block' | 'unblock') => {
        setSelectedId(quiz?._id || '');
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
                data={quizzes}
                columns={columns}
                title='Quiz'
                onSearch={onSearch}
                onNew={onNewQuiz}
                pagination={pagination}
            />

            <ConfirmationAlert
                show={showAlert}
                handleClose={handleClose}
                handleConfirm={handleConfirm}
                title={`${toPascalCase(operation)}?`}
                message={`Are you sure to ${operation} quiz?`}
                confirmText={toPascalCase(operation)}
                confirmButtonVariant='danger'
            />
        </>
    );
};

export default QuizList;
