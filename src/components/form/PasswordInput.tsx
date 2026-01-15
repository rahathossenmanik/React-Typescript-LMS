import Input from './Input';
import {validatePassword} from '../../helpers/validations';
import {useState} from 'react';
import {FaEye} from 'react-icons/fa';
import {InputGroup} from 'react-bootstrap';
import {FormType} from '../../hooks/useForm';

const placeholder = '********';

const PasswordInput = (props: PasswordInputProps) => {
    const {label = 'Password', ...rest} = props;
    const [type, setType] = useState<string>('password');

    const toggleType = () => {
        type === 'password' ? setType('text') : setType('password');
    };
    return (
        <>
            <Input
                label={label}
                type={type}
                placeholder={placeholder}
                validation={validatePassword}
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

export default PasswordInput;

export interface PasswordInputProps {
    name: string;
    form: FormType;
    label?: string;
    isRequired?: boolean;
}
