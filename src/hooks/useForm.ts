import {useState} from 'react';

const useForm = <T>(initialValues: T, onSubmit: (values: T) => void) => {
    const [values, setValues] = useState<T>(initialValues);
    const [errors, setErrors] = useState<FieldError>({});
    const [isValidated, setIsValidated] = useState<boolean>(false);
    const [dirtyFields, setDirtyFields] = useState<Record<string, boolean>>({});
    const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});

    const setFieldValue = (name: string, value: string, error?: string) => {
        setValues(prev => ({...prev, [name]: value}));

        if (error) setErrors(prev => ({...prev, [name]: error}));
        else setErrors(({[name]: _, ...rest}) => ({...rest}));

        if (!dirtyFields[name]) {
            setDirtyFields(prev => ({...prev, [name]: true}));
        }
    };

    const handleChange = setFieldValue;

    const handleBlur = (name: string, error?: string) => {
        if (error) setErrors(prev => ({...prev, [name]: error}));
        else setErrors(({[name]: _, ...rest}) => ({...rest}));

        setTouchedFields(prev => ({...prev, [name]: true}));
    };

    const setFieldError = (name: string, error?: string) => {
        if (error) setErrors(prev => ({...prev, [name]: error}));
        else setErrors(({[name]: _, ...rest}) => ({...rest}));
    };

    const resetFieldError = (name: string) => {
        setErrors(({[name]: _, ...rest}) => ({...rest}));
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        const form = event.currentTarget;
        event.preventDefault();
        event.stopPropagation();
        const isValid = form.checkValidity() === true;
        setIsValidated(true);
        if (isValid) {
            onSubmit(values);
        }
    };

    const isValid = Object.entries(errors)?.length === 0;
    const isInvalid = !isValid;

    return {
        values,
        errors,
        isInvalid,
        isValid,
        isValidated,
        dirtyFields,
        touchedFields,
        setFieldValue,
        handleChange,
        handleBlur,
        setFieldError,
        resetFieldError,
        handleSubmit,
        form: {
            values,
            errors,
            isInvalid,
            isValid,
            isValidated,
            dirtyFields,
            touchedFields,
            setFieldValue,
            handleChange,
            handleBlur,
            setFieldError,
            resetFieldError,
            handleSubmit
        }
    };
};

export default useForm;

export interface Field {
    value: string | number;
    isInvalid: boolean;
}

export interface Fields {
    [key: string]: Field;
}

export interface Values {
    [key: string]: string | number | any;
}

export interface FieldError {
    [key: string]: string | number | any;
}

export interface FormType {
    values: Values;
    errors: FieldError;
    isInvalid: boolean;
    isValid: boolean;
    isValidated: boolean;
    dirtyFields: Record<string, boolean>;
    touchedFields: Record<string, boolean>;
    setFieldValue: (name: string, value: string, error?: string) => void;
    handleChange: (name: string, value: string, error?: string) => void;
    handleBlur: (name: string, error?: string) => void;
    setFieldError: (name: string, error?: string) => void;
    resetFieldError: (name: string) => void;
    handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}
