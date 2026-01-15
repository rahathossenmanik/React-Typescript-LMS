import {Button, Card, Col, Container, Row} from 'react-bootstrap';
import DataTable, {Column, DataRow} from './DataTable';
import SearchInput from '../form/SearchInput';
import ListPagination, {ListPaginationProps} from './ListPagination';
import {useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {Role} from '../../constants/enum/roles';

const TabularListPage = <T extends DataRow>(props: TabularListPageProps<T>) => {
    const {title, onSearch, onNew, data, columns, pagination} = props;
    const {
        user: {role}
    } = useSelector((state: RootState) => state.auth);

    return (
        <Container className='my-3'>
            <Row>
                <Col xs='12' className='mt-3'>
                    <h1 className='px-3'>{`${title} List`}</h1>
                    <Card className='border-0 shadow'>
                        <Card.Body>
                            <Row className='justify-content-between my-3'>
                                <Col sm='8' md='6'>
                                    <SearchInput placeholder={`Search ${title}`} onChange={onSearch}></SearchInput>
                                </Col>
                                {onNew && role !== Role.Moderator && (
                                    <Col sm='4' md='3' lg='2' className='text-end'>
                                        <Button onClick={onNew}>{`Add ${title}`}</Button>
                                    </Col>
                                )}
                            </Row>
                            <DataTable data={data} columns={columns} />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <ListPagination {...pagination} />
        </Container>
    );
};

export default TabularListPage;

export interface TabularListPageProps<T> {
    title: string;
    onSearch: (value: string) => void;
    onNew?: () => void;
    data: T[];
    columns: Column<T>[];
    pagination: ListPaginationProps;
}
