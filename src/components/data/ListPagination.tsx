import {useEffect, useState} from 'react';
import {Button, Form} from 'react-bootstrap';
import Pagination from 'react-bootstrap/Pagination';

const FIRST_PAGE = 1;

const ListPagination = (props: ListPaginationProps) => {
    const {totalCount, perPage = 12, page = FIRST_PAGE, onPageChange, onPerPageChange} = props;
    const [isFirstPage, setIsFirstPage] = useState<boolean>(true);
    const [isLastPage, setIsLastPage] = useState<boolean>(false);
    const [lastPage, setLastPage] = useState(totalCount / perPage);

    useEffect(() => {
        const totalPages = Math.ceil(totalCount / perPage) || 1;
        const lastPage = totalPages;

        setLastPage(lastPage);
        setIsFirstPage(page === FIRST_PAGE);
        setIsLastPage(page === lastPage);
        if (page > lastPage) onPageChange(lastPage);
    }, [perPage, totalCount]);

    return (
        <div className='d-flex justify-content-end my-4'>
            <Form.Select
                className='pagination-size-dropdown me-3 mb-3'
                defaultValue={perPage}
                onChange={e => onPerPageChange(Number(e?.target?.value))}
            >
                {[6, 8, 10, 12, 16, 20, 30, 50]?.map(page => (
                    <option key={page} value={page}>
                        {page}
                    </option>
                ))}
            </Form.Select>
            <Pagination className=''>
                <Pagination.First as={Button} onClick={() => onPageChange(FIRST_PAGE)} disabled={isFirstPage} />
                <Pagination.Prev as={Button} onClick={() => onPageChange(page - 1)} disabled={isFirstPage} />

                {page - 3 >= FIRST_PAGE && <Pagination.Ellipsis as={Button} onClick={() => onPageChange(page - 3)} />}

                {page - 2 >= FIRST_PAGE && (
                    <Pagination.Item as={Button} onClick={() => onPageChange(page - 2)}>
                        {page - 2}
                    </Pagination.Item>
                )}
                {page - 1 >= FIRST_PAGE && (
                    <Pagination.Item as={Button} onClick={() => onPageChange(page - 1)}>
                        {page - 1}
                    </Pagination.Item>
                )}
                <Pagination.Item onClick={() => onPageChange(page)} active>
                    {page}
                </Pagination.Item>
                {page + 1 <= lastPage && (
                    <Pagination.Item as={Button} onClick={() => onPageChange(page + 1)}>
                        {page + 1}
                    </Pagination.Item>
                )}
                {page + 2 <= lastPage && (
                    <Pagination.Item as={Button} onClick={() => onPageChange(page + 2)}>
                        {page + 2}
                    </Pagination.Item>
                )}

                {page + 3 <= lastPage && <Pagination.Ellipsis as={Button} onClick={() => onPageChange(page + 3)} />}

                <Pagination.Next as={Button} onClick={() => onPageChange(page + 1)} disabled={isLastPage} />
                <Pagination.Last as={Button} onClick={() => onPageChange(lastPage)} disabled={isLastPage} />
            </Pagination>
        </div>
    );
};

export default ListPagination;

export interface ListPaginationProps {
    page: number;
    perPage: number;
    totalCount: number;
    onPageChange: (page: number) => void;
    onPerPageChange: (perPage: number) => void;
}
