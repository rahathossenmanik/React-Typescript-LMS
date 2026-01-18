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
    const {values, isValid, handleChange} = useForm(initialValues);
    const dispatch = useDispatch();

    const onSubmit = async () => {
        if (isValid) {
            const res = await put<IChangePassRes>(USER_API.change_password(), values);
            if (res) {
                dispatch(logout());
                postLogout();
            }
        }
    };

    return (
        <Row className='content-with-header-footer justify-content-center align-items-center w-100 overflow-auto'>
            <Col xl='4' lg='5' md='6' sm='8' xs='11' className='mt-3'>
                <Card className='p-4 border-0 shadow-lg'>
                    <Card.Body>
                        <Form>
                            <Row className='mt-3'>
                                <EmailInput name='email' initialValue={initialValues.email} onChange={handleChange} />
                            </Row>
                            <Row className='mt-3'>
                                <PasswordInput
                                    name='oldPassword'
                                    label='Old Password'
                                    initialValue={initialValues.oldPassword}
                                    onChange={handleChange}
                                />
                            </Row>
                            <Row className='mt-3'>
                                <PasswordInput
                                    name='newPassword'
                                    label='New Password'
                                    initialValue={initialValues.newPassword}
                                    onChange={handleChange}
                                />
                            </Row>
                            <Row className='mt-3'>
                                <ConfirmPasswordInput
                                    name='confirmNewPassword'
                                    label='Confirm New Password'
                                    initialValue={initialValues.confirmNewPassword}
                                    password={values.newPassword as string}
                                    onChange={handleChange}
                                />
                            </Row>
                            <Row className='mt-4 px-2'>
                                <Button onClick={onSubmit} disabled={isLoading}>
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
