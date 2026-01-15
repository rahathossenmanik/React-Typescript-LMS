import Input from './Input';
import {useState} from 'react';
import {FaEye} from 'react-icons/fa';
import {InputGroup} from 'react-bootstrap';
import {FormType} from '../../hooks/useForm';

const placeholder = '********';

const ConfirmPasswordInput = (props: ConfirmPasswordInputProps) => {
    const {password, label = 'Confirm Password', ...rest} = props;
    const [type, setType] = useState<string>('password');

    const validateConfirmPassword = (value: string) => {
        if (password !== value) return {isValid: false, errorMessage: "Password didn't match"};
        return {isValid: true};
    };

    const toggleType = () => {
        type === 'password' ? setType('text') : setType('password');
    };
    return (
        <>
            <Input
                label={label}
                type={type}
                placeholder={placeholder}
                validation={validateConfirmPassword}
                end={
                    <InputGroup.Text className='rounded-end cursor-pointer' onClick={toggleType}>
                        <FaEye />
                    </InputGroup.Text>
                }
                {...rest}
            />
        </>
    );
};

export default ConfirmPasswordInput;

export interface ConfirmPasswordInputProps {
    name: string;
    password: string;
    form: FormType;
    label?: string;
    isRequired?: boolean;
}
