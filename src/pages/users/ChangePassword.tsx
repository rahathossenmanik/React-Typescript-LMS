import {Button, Card, Col, Form, Row} from 'react-bootstrap';
import useForm from '../../hooks/useForm';
import {logout} from '../../store/slices/authSlice';
import {useDispatch} from 'react-redux';
import {USER_API} from '../../constants/api/userEndpoints';
import {postLogout} from '../../helpers/authHelper';
import EmailInput from '../../components/form/EmailInput';
import PasswordInput from '../../components/form/PasswordInput';
import ConfirmPasswordInput from '../../components/form/ConfirmPasswordInput';
import useAPI from '../../hooks/useAPI';
import {IChangePassRes} from '../../interfaces/IToken';

const initialValues = {
    email: '',
    oldPassword: '',
    newPassword: '',
    confirmNewPassword: ''
};

const ChangePassword = () => {
    const {put, isLoading} = useAPI();
    const dispatch = useDispatch();

    const onSubmit = async <T = typeof initialValues,>(values: T) => {
        if (isValid) {
            const res = await put<IChangePassRes, T>(USER_API.change_password(), values);
            if (res) {
                dispatch(logout());
                postLogout();
            }
        }
    };
    const {values, isValid, isValidated, handleSubmit, form} = useForm(initialValues, onSubmit);

    return (
        <Row className='content-with-header-footer justify-content-center align-items-center w-100 overflow-auto'>
            <Col xl='4' lg='5' md='6' sm='8' xs='11' className='mt-3'>
                <Card className='p-4 border-0 shadow-lg'>
                    <Card.Body>
                        <Form noValidate validated={isValidated} onSubmit={handleSubmit}>
                            <Row className='mt-3'>
                                <EmailInput name='email' form={form} isRequired />
                            </Row>
                            <Row className='mt-3'>
                                <PasswordInput name='oldPassword' label='Old Password' form={form} isRequired />
                            </Row>
                            <Row className='mt-3'>
                                <PasswordInput name='newPassword' label='New Password' form={form} isRequired />
                            </Row>
                            <Row className='mt-3'>
                                <ConfirmPasswordInput
                                    name='confirmNewPassword'
                                    label='Confirm New Password'
                                    password={values.newPassword as string}
                                    form={form}
                                    isRequired
                                />
                            </Row>
                            <Row className='mt-4 px-2'>
                                <Button type='submit' disabled={isLoading}>
                                    Change Password
                                </Button>
                            </Row>
                        </Form>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    );
};

export default ChangePassword;
