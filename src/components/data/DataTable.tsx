import {Table} from 'react-bootstrap';

const DataTable = <T extends DataRow>(props: DataTableProps<T>) => {
    const {data, columns} = props;

    return (
        <Table striped responsive>
            <thead>
                <tr>
                    {columns?.map((column, i) => (
                        <th key={i} className={`py-3 ${column?.align ? `text-${column?.align}` : ''}`}>
                            {column?.title}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {data?.map((row: T, i: number) => (
                    <tr key={i}>
                        {columns?.map((column: Column<T>, j: number) => (
                            <td key={i + '' + j} className={`py-3 ${column?.align ? `text-${column?.align}` : ''}`}>
                                {(column?.render && column?.render(row)) ||
                                    (column?.field && (row[column?.field] as React.ReactNode))}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </Table>
    );
};

export default DataTable;

export interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
}

export interface Column<T> {
    title: string;
    field?: keyof T;
    align?: 'start' | 'end' | 'center';
    render?: (row: T) => React.ReactNode;
}

export interface DataRow {
    [key: string]: unknown;
}
