import {useState, useEffect} from 'react';

const useForm = (initialValues: Values) => {
    const initialFields = Object.keys(initialValues).reduce((acc, key) => {
        acc[key] = {value: initialValues[key], isInvalid: false};
        return acc;
    }, {} as Fields);
    const [fields, setFields] = useState<Fields>(initialFields);
    const [isValid, setIsValid] = useState<boolean>(false);

    useEffect(() => {
        const checkValidity = () => {
            const values: Values = {};
            let allValid = true;
            for (const key in fields) {
                values[key] = fields[key].value;
                if (fields[key].isInvalid) {
                    allValid = false;
                }
            }
            setIsValid(allValid);
        };

        checkValidity();
    }, [fields]);

    const handleChange = (name: string, field: Field) => {
        setFields(prevFields => ({
            ...prevFields,
            [name]: field
        }));
    };

    const values = Object.keys(fields).reduce<Values>((acc, key) => {
        acc[key] = fields[key].value;
        return acc;
    }, {});

    const isInvalid = Object.keys(fields).reduce<{[key: string]: boolean}>((acc, key) => {
        acc[key] = fields[key].isInvalid;
        return acc;
    }, {});

    return {fields, values, isInvalid, isValid, handleChange};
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
