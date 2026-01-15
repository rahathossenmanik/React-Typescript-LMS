import {useNavigate} from 'react-router-dom';
import TabularListPage from '../../components/data/TabularListPage';
import {FaTrash, FaWrench} from 'react-icons/fa';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {IUser} from '../../interfaces/IUser';
import ConfirmationAlert from '../../components/helper/ConfirmationAlert';
import {USER_API} from '../../constants/api/userEndpoints';
import {ListPaginationProps} from '../../components/data/ListPagination';
import {toPascalCase} from '../../helpers/stringHelper';
import LoadingPage from '../../components/data/LoadingPage';
import {Column} from '../../components/data/DataTable';
import {IPaginatedResult} from '../../interfaces/IPaginatedResult';
import useAPI from '../../hooks/useAPI';

const UserList = () => {
    const {get, del, isLoading} = useAPI();
    const navigate = useNavigate();
    const [users, setUsers] = useState<IUser[]>([]);

    const [page, setPage] = useState<number>(1);
    const [perPage, setPerPage] = useState<number>(12);
    const [totalCount, setTotalCount] = useState<number>(0);
    const [query, setQuery] = useState<string>('');
    const [showAlert, setShowAlert] = useState(false);
    const [selectedId, setSelectedId] = useState<string>('');

    useEffect(() => {
        getUserList();
    }, [page, perPage, query]);

    const getUserList = async () => {
        const res = await get<IPaginatedResult<IUser>>(USER_API.get_paginated_catalog(page, perPage, query));
        if (res) {
            setUsers(res?.data);
            setTotalCount(res?.totalCount);
        }
    };

    const columns: Column<IUser>[] = [
        {title: '#Id', field: 'userId'},
        {title: 'Name', field: 'name'},
        {title: 'Email', field: 'email'},
        {title: 'Role', render: row => <>{toPascalCase(row?.role)}</>},
        {
            title: 'Action',
            render: row => (
                <>
                    <FaWrench size={20} className='cursor-pointer mx-1' onClick={() => onConfigUser(row?.userId)} />
                    <FaTrash size={20} className='text-danger cursor-pointer mx-1' onClick={() => handleDelete(row)} />
                </>
            )
        }
    ];

    const onPageChange = useCallback((page: number) => setPage(page), []);

    const onPerPageChange = useCallback((perPage: number) => setPerPage(perPage), []);

    const onSearch = (value: string) => {
        setQuery(value);
    };

    const onConfigUser = (userId: number) => {
        navigate(`/user/manage/${userId}`);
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

    const onDeleteUser = async () => {
        const res = await del(USER_API.delete(selectedId));
        if (res) {
            getUserList();
            setSelectedId('');
        }
    };

    const handleDelete = (user: IUser) => {
        setSelectedId(user?._id || '');
        handleShow();
    };

    const handleConfirm = async () => {
        await onDeleteUser();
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
            <TabularListPage data={users} columns={columns} title='User' onSearch={onSearch} pagination={pagination} />

            <ConfirmationAlert
                show={showAlert}
                handleClose={handleClose}
                handleConfirm={handleConfirm}
                title='Delete?'
                message='Are you sure to delete user?'
                confirmText='Delete'
                confirmButtonVariant='danger'
            />
        </>
    );
};

export default UserList;
