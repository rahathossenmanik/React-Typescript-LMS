import {useEffect, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {Button, Card, Col, Form, Row} from 'react-bootstrap';
import {horizontalLogo} from '../../assets/images';
import EmailInput from '../../components/form/EmailInput';
import PasswordInput from '../../components/form/PasswordInput';
import useForm from '../../hooks/useForm';
import {AUTH_API} from '../../constants/api/authEndpoints';
import {preLogin} from '../../helpers/authHelper';
import {useDispatch} from 'react-redux';
import {login, saveUser} from '../../store/slices/authSlice';
import {ILoginResponse} from '../../interfaces/IToken';
import {CatchError} from '../../contexts/ErrorContext';
import useAPI from '../../hooks/useAPI';
import {useToaster} from '../../contexts/ToasterContext';

const initialValues = {
    email: '',
    password: ''
};

const Login = () => {
    const {values, isValid, handleChange} = useForm(initialValues);
    const navigate = useNavigate();
    const {post, isLoading} = useAPI();
    const dispatch = useDispatch();
    const {showToaster} = useToaster();
    const [error, setError] = useState<CatchError>(null);

    useEffect(() => {
        error &&
            showToaster(
                'error',
                error?.response?.data?.message ||
                    error?.response?.statusText ||
                    error?.message ||
                    'Authentication failed!'
            );
    }, [error]);

    const onSubmit = async () => {
        if (isValid) {
            try {
                const res = await post<ILoginResponse>(AUTH_API.authenticate(), values);
                const {accessToken} = res;
                const decoded = preLogin(accessToken);
                if (decoded) {
                    dispatch(saveUser(decoded));
                    localStorage.setItem('accessToken', accessToken);
                    dispatch(login());
                    navigate('/');
                }
            } catch (error) {
                setError(error as CatchError);
            }
        }
    };

    return (
        <Row className='login-page-header-footer justify-content-center align-items-center w-100'>
            <Col xl='4' lg='5' md='6' sm='8' xs='11' className='my-auto'>
                <Card className='p-4 border-0 shadow-lg'>
                    <Card.Img variant='top' src={horizontalLogo} />
                    <Card.Body>
                        <Form>
                            <Row className='mt-3'>
                                <EmailInput name='email' initialValue={initialValues.email} onChange={handleChange} />
                            </Row>
                            <Row className='mt-3'>
                                <PasswordInput
                                    name='password'
                                    initialValue={initialValues.password}
                                    onChange={handleChange}
                                />
                            </Row>
                            <Row className='mt-4 px-2'>
                                <Button onClick={onSubmit} disabled={isLoading}>
                                    Login
                                </Button>
                            </Row>
                            <Row className='mt-3 text-center'>
                                <p>
                                    New Here?{' '}
                                    <Link className='text-primary' to='/registration'>
                                        Register !!!!
                                    </Link>
                                </p>
                            </Row>
                            {/* <Row className='text-center'>
                                <Link className='text-primary' to='/forgot-password'>
                                    Forgotten Password
                                </Link>
                            </Row> */}
                        </Form>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    );
};

export default Login;
