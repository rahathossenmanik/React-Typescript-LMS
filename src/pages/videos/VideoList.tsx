import {useNavigate} from 'react-router-dom';
import TabularListPage from '../../components/data/TabularListPage';
import {FaBan, FaPen, FaTrash, FaUndoAlt} from 'react-icons/fa';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {IVideo} from '../../interfaces/IVideo';
import {VIDEO_API} from '../../constants/api/videoEndpoints';
import ConfirmationAlert from '../../components/helper/ConfirmationAlert';
import {ListPaginationProps} from '../../components/data/ListPagination';
import LoadingPage from '../../components/data/LoadingPage';
import {Column} from '../../components/data/DataTable';
import {useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {Role} from '../../constants/enum/roles';
import {toPascalCase} from '../../helpers/stringHelper';
import {IPaginatedResult} from '../../interfaces/IPaginatedResult';
import useAPI from '../../hooks/useAPI';
import {toHhMmSsFormat} from '../../helpers/commonHelper';

const VideoList = () => {
    const navigate = useNavigate();
    const {get, post, del, isLoading} = useAPI();
    const {
        auth: {
            user: {role}
        }
    } = useSelector((state: RootState) => state);
    const [videos, setVideos] = useState<IVideo[]>([]);

    const [page, setPage] = useState<number>(1);
    const [perPage, setPerPage] = useState<number>(12);
    const [totalCount, setTotalCount] = useState<number>(0);
    const [query, setQuery] = useState<string>('');
    const [showAlert, setShowAlert] = useState(false);
    const [selectedId, setSelectedId] = useState<string>('');
    const [operation, setOperation] = useState<'delete' | 'block' | 'unblock'>('delete');

    useEffect(() => {
        getVideoList();
    }, [page, perPage, query]);

    const getVideoList = async () => {
        const res = await get<IPaginatedResult<IVideo>>(VIDEO_API.get_paginated_list(page, perPage, query));
        if (res) {
            setVideos(res?.data);
            setTotalCount(res?.totalCount);
        }
    };

    const columns: Column<IVideo>[] = [
        {title: '#Id', field: 'videoId'},
        {title: 'Title', field: 'title'},
        {
            title: 'Published',
            render: row => <>{new Date(row?.publishedDate).toLocaleDateString()}</>
        },
        {title: 'Views', field: 'viewCount'},
        {
            title: 'Length',
            render: row => toHhMmSsFormat(row?.lengthInSeconds),
            align: 'end'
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
                    {/* <FaEye size={20} className='cursor-pointer mx-1' onClick={() => onViewVideo(row?.videoId)} /> */}
                    <FaPen size={20} className='text-warning cursor-pointer mx-1' onClick={() => onUpdateVideo(row)} />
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

    const onNewVideo = () => {
        navigate(`/video/new`);
    };

    // const onViewVideo = (videoId: number) => {
    //     navigate(`/video/view/${videoId}`);
    // };

    const onUpdateVideo = (video: IVideo) => {
        navigate(`/video/update/${video?.videoId || ''}`, {state: video});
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
        if (operation === 'delete') res = await del(VIDEO_API.delete(selectedId));
        if (operation === 'block') res = await post(VIDEO_API.block(selectedId));
        if (operation === 'unblock') res = await post(VIDEO_API.unblock(selectedId));
        if (res) {
            getVideoList();
            setSelectedId('');
        }
    };

    const handleDangerOperation = (video: IVideo, op: 'delete' | 'block' | 'unblock') => {
        setSelectedId(video?._id || '');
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
                data={videos}
                columns={columns}
                title='Video'
                onSearch={onSearch}
                onNew={onNewVideo}
                pagination={pagination}
            />

            <ConfirmationAlert
                show={showAlert}
                handleClose={handleClose}
                handleConfirm={handleConfirm}
                title={`${toPascalCase(operation)}?`}
                message={`Are you sure to ${operation} video?`}
                confirmText={toPascalCase(operation)}
                confirmButtonVariant='danger'
            />
        </>
    );
};

export default VideoList;
