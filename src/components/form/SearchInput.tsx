import {Form, InputGroup} from 'react-bootstrap';
import {debounce} from '../../utils/debounce';

const SearchInput = (props: SearchInputProps) => {
    const {label, onChange, type = 'text', size, ...rest} = props;

    // Debounce the change function
    const debouncedChange = debounce(onChange, 1000);

    const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.target.value;
        debouncedChange(value);
    };
    return (
        <>
            <Form.Group className='mb-3'>
                {label && <Form.Label>{label}</Form.Label>}
                <InputGroup>
                    <Form.Control type={type} size={size || undefined} onChange={onInputChange} {...rest} />
                </InputGroup>
            </Form.Group>
        </>
    );
};

export default SearchInput;

export interface SearchInputProps {
    placeholder: string;
    onChange: (value: string) => void;
    label?: string;
    type?: string;
    size?: 'sm' | 'lg' | undefined;
}
