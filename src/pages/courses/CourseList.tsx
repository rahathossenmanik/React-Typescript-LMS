import {useNavigate} from 'react-router-dom';
import TabularListPage from '../../components/data/TabularListPage';
import {FaBan, FaEye, FaPen, FaTrash, FaUndoAlt} from 'react-icons/fa';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {ICourse} from '../../interfaces/ICourse';
import {COURSE_API} from '../../constants/api/courseEndpoints';
import {ListPaginationProps} from '../../components/data/ListPagination';
import ConfirmationAlert from '../../components/helper/ConfirmationAlert';
import LoadingPage from '../../components/data/LoadingPage';
import {Column} from '../../components/data/DataTable';
import {useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {Role} from '../../constants/enum/roles';
import {toPascalCase} from '../../helpers/stringHelper';
import {IPaginatedResult} from '../../interfaces/IPaginatedResult';
import useAPI from '../../hooks/useAPI';

const CourseList = () => {
    const navigate = useNavigate();
    const {get, post, del, isLoading} = useAPI();
    const {
        auth: {
            user: {role}
        }
    } = useSelector((state: RootState) => state);
    const [courses, setCourses] = useState<ICourse[]>([]);

    const [page, setPage] = useState<number>(1);
    const [perPage, setPerPage] = useState<number>(12);
    const [totalCount, setTotalCount] = useState<number>(0);
    const [query, setQuery] = useState<string>('');
    const [showAlert, setShowAlert] = useState(false);
    const [selectedId, setSelectedId] = useState<string>('');
    const [operation, setOperation] = useState<'delete' | 'block' | 'unblock'>('delete');

    useEffect(() => {
        getCourseList();
    }, [page, perPage, query]);

    const getCourseList = async () => {
        const res = await get<IPaginatedResult<ICourse>>(COURSE_API.get_paginated_list(page, perPage, query));
        if (res) {
            setCourses(res?.data);
            setTotalCount(res?.totalCount);
        }
    };

    const columns: Column<ICourse>[] = [
        {title: '#Id', field: 'courseId'},
        {title: 'Title', field: 'title'},
        {title: 'Articles', field: 'numArticles'},
        {title: 'Videos', field: 'numVideos'},
        {title: 'Quizzes', field: 'numQuizzes'},
        {title: 'Students', field: 'numStudents'},
        {
            title: 'Instructor',
            render: row => <>{row?.instructor?.name}</>
        },
        {title: 'Level', field: 'level'},
        {
            title: 'Timeline',
            render: row => <>{`${row?.timeline} weeks`}</>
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
                    <FaEye size={20} className='cursor-pointer mx-1' onClick={() => onViewCourse(row?.courseId)} />
                    <FaPen size={20} className='text-warning cursor-pointer mx-1' onClick={() => onUpdateCourse(row)} />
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

    const onNewCourse = () => {
        navigate(`/course/new`);
    };

    const onViewCourse = (courseId: number) => {
        navigate(`/course/preview/${courseId}`);
    };

    const onUpdateCourse = (course: ICourse) => {
        navigate(`/course/update/${course?.courseId || ''}`, {state: course});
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
        if (operation === 'delete') res = await del(COURSE_API.delete(selectedId));
        if (operation === 'block') res = await post(COURSE_API.block(selectedId));
        if (operation === 'unblock') res = await post(COURSE_API.unblock(selectedId));
        if (res) {
            getCourseList();
            setSelectedId('');
        }
    };

    const handleDangerOperation = (course: ICourse, op: 'delete' | 'block' | 'unblock') => {
        setSelectedId(course?._id || '');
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
                data={courses}
                columns={columns}
                title='Course'
                onSearch={onSearch}
                onNew={onNewCourse}
                pagination={pagination}
            />

            <ConfirmationAlert
                show={showAlert}
                handleClose={handleClose}
                handleConfirm={handleConfirm}
                title={`${toPascalCase(operation)}?`}
                message={`Are you sure to ${operation} course?`}
                confirmText={toPascalCase(operation)}
                confirmButtonVariant='danger'
            />
        </>
    );
};

export default CourseList;
