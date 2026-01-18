import classNames from 'classnames';
import {useEffect, useState} from 'react';
import {Form, InputGroup} from 'react-bootstrap';
import {Field} from '../../hooks/useForm';

const Input = (props: InputProps) => {
    const {
        label,
        onChange,
        type = 'text',
        initialValue = '',
        validation,
        isRequired = false,
        size,
        start,
        end,
        ...rest
    } = props;

    const [value, setValue] = useState<string | number>(initialValue);
    const [isDirty, setIsDirty] = useState<boolean>(false);
    const [isInvalid, setIsInvalid] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>('');

    useEffect(() => {
        if (value === initialValue) {
            setIsDirty(false);
        } else {
            setIsDirty(true);
        }
    }, [value, initialValue]);

    const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.target.value;
        const name = e.target.name;

        const {isValid = true, errorMessage = ''} = validation?.(value) || {};
        // if (!isValid) e.target.setCustomValidity(errorMessage);
        // else if (e.target.validationMessage) setErrorMessage(e.target.validationMessage);
        // else e.target.setCustomValidity('');
        const isInvalid = !isValid;
        setIsInvalid(isInvalid);
        setErrorMessage(errorMessage);

        setValue(value);
        onChange?.(name, {value, isInvalid});
    };
    return (
        <Form.Group className='mb-3'>
            <Form.Label>
                {label}
                {isRequired && <span className='text-danger ms-1'>*</span>}
            </Form.Label>
            <InputGroup hasValidation>
                {start ?? null}
                <Form.Control
                    className={classNames(
                        (start || end) && 'rounded-0',
                        start && !end && 'rounded-end',
                        !start && end && 'rounded-start'
                    )}
                    type={type}
                    size={size || undefined}
                    value={value}
                    onChange={onInputChange}
                    isInvalid={isDirty && isInvalid}
                    required={isRequired}
                    {...rest}
                />
                {end ?? null}
                {isDirty && isInvalid && <Form.Control.Feedback type='invalid'>{errorMessage}</Form.Control.Feedback>}
                {!value && isRequired && (
                    <Form.Control.Feedback type='invalid'>
                        {(errorMessage !== 'Please fill out this field.' && errorMessage) || `${label} is required!`}
                    </Form.Control.Feedback>
                )}
            </InputGroup>
        </Form.Group>
    );
};

export default Input;

export interface InputProps {
    name: string;
    label: string;
    onChange: (name: string, field: Field) => void;
    type?: string;
    initialValue?: string | number;
    validation?: (value: string) => {
        isValid: boolean;
        errorMessage?: string;
    };
    isRequired?: boolean;
    placeholder?: string;
    size?: 'sm' | 'lg';
    start?: React.ReactNode;
    end?: React.ReactNode;
}
