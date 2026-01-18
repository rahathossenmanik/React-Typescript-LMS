import Input from './Input';
import {validateEmail} from '../../helpers/validations';
import {Field} from '../../hooks/useForm';

const label = 'Email address';
const type = 'email';
const placeholder = 'name@example.com';

const EmailInput = (props: EmailInputProps) => {
    const {...rest} = props;
    return <Input label={label} type={type} placeholder={placeholder} validation={validateEmail} {...rest} />;
};

export default EmailInput;

export interface EmailInputProps {
    name: string;
    initialValue?: string;
    onChange: (name: string, field: Field) => void;
}
