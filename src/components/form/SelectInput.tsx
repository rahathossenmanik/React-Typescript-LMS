import {useEffect, useState} from 'react';
import {Form, InputGroup} from 'react-bootstrap';
import {Field} from '../../hooks/useForm';

const SelectInput = (props: SelectInputProps) => {
    const {label, options, onChange, initialValue = '', validation, isRequired = false, size, ...rest} = props;

    const [value, setValue] = useState<string | number>(initialValue);
    const [isDirty, setIsDirty] = useState<boolean>(false);
    const [isInvalid, setIsInvalid] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>('');

    useEffect(() => {
        if (value !== initialValue) {
            setIsDirty(true);
        } else {
            setIsDirty(false);
        }
    }, [value, initialValue]);

    const onSelectionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        const name = e.target.name;

        const {isValid = true, errorMessage = ''} = (validation && validation(value)) || {};
        const isInvalid = !isValid;
        setIsInvalid(isInvalid);
        setErrorMessage(errorMessage);

        setValue(value);
        onChange && onChange(name, {value, isInvalid});
    };
    return (
        <>
            <Form.Group className='mb-3'>
                <Form.Label>
                    {label}
                    {isRequired && <span className='text-danger ms-1'>*</span>}
                </Form.Label>
                <InputGroup hasValidation>
                    <Form.Select
                        defaultValue={initialValue}
                        isInvalid={isDirty && isInvalid}
                        onChange={onSelectionChange}
                        required={isRequired}
                        {...rest}
                    >
                        <option value='' disabled>
                            Please select...
                        </option>
                        {options?.map(option => (
                            <option key={option?.value} value={option?.value}>
                                {option?.label}
                            </option>
                        ))}
                    </Form.Select>
                    {isDirty && isInvalid && (
                        <Form.Control.Feedback type='invalid'>{errorMessage}</Form.Control.Feedback>
                    )}
                    {isRequired && (
                        <Form.Control.Feedback type='invalid'>{`${label} is required!`}</Form.Control.Feedback>
                    )}
                </InputGroup>
            </Form.Group>
        </>
    );
};

export default SelectInput;

export interface SelectInputProps {
    name: string;
    label: string;
    options: {label: string; value: string | number}[];
    onChange: (name: string, field: Field) => void;
    initialValue?: string | number;
    validation?: (value: string) => {
        isValid: boolean;
        errorMessage?: string;
    };
    isRequired?: boolean;
    size?: 'sm' | 'lg' | undefined;
}
