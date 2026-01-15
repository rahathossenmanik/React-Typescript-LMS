import {Button, Card, Col, Container, Form, Row} from 'react-bootstrap';
import useForm from '../../hooks/useForm';
import {login, saveUser} from '../../store/slices/authSlice';
import {useDispatch, useSelector} from 'react-redux';
import Input from '../../components/form/Input';
import {USER_API} from '../../constants/api/userEndpoints';
import {RootState} from '../../store/store';
import {preLogin} from '../../helpers/authHelper';
import {IUser} from '../../interfaces/IUser';
import {useNavigate} from 'react-router-dom';
import {ILoginResponse} from '../../interfaces/IToken';
import useAPI from '../../hooks/useAPI';

const ProfileUpdate = () => {
    const {put, isLoading} = useAPI();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {user} = useSelector((state: RootState) => state.auth);

    const initialValues: Partial<IUser> = {
        name: user?.name || '',
        phone: user?.phone || '',
        country: user?.country || '',
        postalCode: user?.postalCode || '',
        division: user?.division || '',
        district: user?.district || '',
        upazila: user?.upazila || ''
    };
    const {values, isValid, handleChange} = useForm(initialValues);

    const onSubmit = async () => {
        if (isValid) {
            const res = await put<ILoginResponse>(USER_API.update(), values);
            const {accessToken} = res;
            const decoded = preLogin(accessToken);
            if (decoded) {
                dispatch(saveUser(decoded));
                localStorage.setItem('accessToken', accessToken);
                dispatch(login());
                navigate(0);
            }
        }
    };

    return (
        <Container className='my-3'>
            <Row>
                <Col xs='12' className='mt-3'>
                    <Card className='border-0'>
                        <Card.Header className='bg-white border-0'>
                            <h3>Update Profile</h3>
                        </Card.Header>
                        <Card.Body>
                            <Card className='p-4 border-0 shadow-lg'>
                                <Card.Body>
                                    <Form>
                                        <Row>
                                            <Col md='6' className='mt-3'>
                                                <Input
                                                    name='name'
                                                    label='Name'
                                                    initialValue={initialValues.name}
                                                    onChange={handleChange}
                                                />
                                            </Col>
                                            <Col md='6' className='mt-3'>
                                                <Input
                                                    name='phone'
                                                    label='Mobile'
                                                    initialValue={initialValues.phone}
                                                    onChange={handleChange}
                                                />
                                            </Col>
                                            <Col md='6' className='mt-3'>
                                                <Input
                                                    name='country'
                                                    label='Country'
                                                    initialValue={initialValues.country}
                                                    onChange={handleChange}
                                                />
                                            </Col>
                                            <Col md='6' className='mt-3'>
                                                <Input
                                                    name='postalCode'
                                                    label='Post Code'
                                                    initialValue={initialValues.postalCode}
                                                    onChange={handleChange}
                                                />
                                            </Col>
                                            <Col md='6' className='mt-3'>
                                                <Input
                                                    name='division'
                                                    label='Division'
                                                    initialValue={initialValues.division}
                                                    onChange={handleChange}
                                                />
                                            </Col>
                                            <Col md='6' className='mt-3'>
                                                <Input
                                                    name='district'
                                                    label='District'
                                                    initialValue={initialValues.district}
                                                    onChange={handleChange}
                                                />
                                            </Col>
                                            <Col md='6' className='mt-3'>
                                                <Input
                                                    name='upazila'
                                                    label='Upazila'
                                                    initialValue={initialValues.upazila}
                                                    onChange={handleChange}
                                                />
                                            </Col>
                                            <Col md='6' className='mt-5'>
                                                <Button className='w-100' onClick={onSubmit} disabled={isLoading}>
                                                    Update
                                                </Button>
                                            </Col>
                                        </Row>
                                    </Form>
                                </Card.Body>
                            </Card>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default ProfileUpdate;
