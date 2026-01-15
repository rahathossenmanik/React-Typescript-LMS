import classNames from 'classnames';
import {useEffect, useRef} from 'react';
import {Form, InputGroup} from 'react-bootstrap';
import {FormType} from '../../hooks/useForm';

const Input = (props: InputProps) => {
    const {
        form: {values, errors, isValidated, dirtyFields, touchedFields, setFieldError, handleChange, handleBlur} = {},
        name,
        label,
        type = 'text',
        validation,
        isRequired = false,
        size,
        start,
        end,
        ...rest
    } = props;

    const inputRef = useRef<HTMLInputElement | null>(null);
    const isDirty = dirtyFields?.[name] || false;
    const isTouched = touchedFields?.[name] || false;
    const isInvalid = (isDirty || isTouched || isValidated) && errors?.[name] ? true : false;

    // If default required error occurs set custom message
    useEffect(() => {
        if (inputRef.current?.validity.valueMissing) {
            setFieldError?.(name, `${label} is required!`);
        } else {
            const {errorMessage = ''} = validation?.(values?.[name]) || {};
            handleBlur?.(name, errorMessage);
        }
    }, [inputRef]);

    // If custom error occurs set custom validity
    useEffect(() => {
        if (isInvalid) inputRef.current?.setCustomValidity(errors?.[name]);
        else inputRef.current?.setCustomValidity('');
    }, [isInvalid]);

    const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.target.value;
        const {errorMessage = ''} = validation?.(value) || {};
        handleChange?.(name, value, errorMessage);
    };

    const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.target.value;
        const {errorMessage = ''} = validation?.(value) || {};
        handleBlur?.(name, errorMessage);
    };

    return (
        <>
            <Form.Group className='mb-3'>
                <Form.Label>
                    {label}
                    {isRequired && <span className='text-danger ms-1'>*</span>}
                </Form.Label>
                <InputGroup hasValidation>
                    {start && start}
                    <Form.Control
                        className={classNames(
                            (start || end) && 'rounded-0',
                            start && !end && 'rounded-end',
                            !start && end && 'rounded-start'
                        )}
                        ref={inputRef}
                        type={type}
                        size={size || undefined}
                        value={values?.[name]}
                        onChange={onInputChange}
                        onBlur={onBlur}
                        isInvalid={isDirty && isInvalid}
                        required={isRequired}
                        {...rest}
                    />
                    {end && end}
                    {isInvalid && <Form.Control.Feedback type='invalid'>{errors?.[name]}</Form.Control.Feedback>}
                </InputGroup>
            </Form.Group>
        </>
    );
};

export default Input;

export interface InputProps {
    name: string;
    label: string;
    form: FormType;
    type?: string;
    validation?: (value: string) => {
        isValid: boolean;
        errorMessage?: string;
    };
    isRequired?: boolean;
    placeholder?: string;
    size?: 'sm' | 'lg' | undefined;
    start?: React.ReactNode;
    end?: React.ReactNode;
}
