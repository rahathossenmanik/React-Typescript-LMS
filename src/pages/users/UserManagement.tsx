import {useEffect, useState} from 'react';
import {Form, Card, ListGroup, Container, Row, Col, Button} from 'react-bootstrap';
import {Role} from '../../constants/enum/roles';
import {toPascalCase} from '../../helpers/stringHelper';
import {useNavigate, useParams} from 'react-router-dom';
import {USER_API} from '../../constants/api/userEndpoints';
import {IUser} from '../../interfaces/IUser';
import LoadingPage from '../../components/data/LoadingPage';
import useAPI from '../../hooks/useAPI';

const roleOptions = Object.values(Role)
    .filter(role => role !== Role.SuperAdmin)
    .map(role => ({label: toPascalCase(String(role)), value: String(role)}));

const UserManagement = () => {
    const params = useParams();
    const {userId = ''} = params;
    const navigate = useNavigate();
    const {get, put, isLoading} = useAPI();
    const [selectedRole, setSelectedRole] = useState<string>('user');
    const [user, setUser] = useState<IUser>({} as IUser);

    useEffect(() => {
        const getUserByUserId = async () => {
            const res = await get<IUser>(USER_API.get_by_user_id(userId));
            if (res) {
                setUser(res);
                setSelectedRole(res?.role);
            }
        };

        getUserByUserId();
    }, []);

    const handleRoleChange = (role: string) => {
        setSelectedRole(role);
    };

    const onSubmit = async () => {
        if (selectedRole) {
            const payload = {
                userId: user?.userId,
                role: selectedRole
            };
            const res = await put(USER_API.change_user_role(), payload);
            if (res) navigate('/user/list');
        }
    };

    if (isLoading) return <LoadingPage />;
    return (
        <div>
            <Container className='my-3'>
                <Row className='p-3'>
                    <Col md={6} className='mt-3 p-5'>
                        <Card className='border-0'>
                            <Card.Header className='bg-white border-0'>
                                <h4>
                                    Role for {user?.name} ({user?.email})
                                </h4>
                            </Card.Header>
                            <Card.Body>
                                <Form>
                                    {roleOptions.map(role => (
                                        <Form.Check
                                            key={role?.value}
                                            type='radio'
                                            name='role'
                                            label={role?.label}
                                            value={role?.value}
                                            checked={selectedRole === role?.value}
                                            onChange={e => handleRoleChange(e.currentTarget.value)}
                                        />
                                    ))}
                                    <Button className='mt-4 w-100' onClick={onSubmit}>
                                        Submit
                                    </Button>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={6} className='mt-3 p-5'>
                        <Card className='mt-3'>
                            <Card.Body>
                                <Card.Title>{selectedRole} Role Details</Card.Title>
                                <ListGroup variant='flush'>
                                    {roleDetails[selectedRole]?.map((detail, index) => (
                                        <ListGroup.Item key={index} as='li'>
                                            {detail}
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default UserManagement;

const roleDetails: {[key: string]: string[]} = {
    user: ['Read articles', 'Enroll in courses', 'Watch videos', 'No permissions to edit content'],
    writer: ['All User permissions', 'Write articles', 'Edit own articles', 'Delete own articles'],
    instructor: [
        'All Writer permissions',
        'Create courses, videos, and quizzes',
        'Edit own courses, videos, and quizzes',
        'Delete own courses, videos, and quizzes'
    ],
    moderator: [
        'Update any content',
        'Block or unblock any content',
        'No permissions to create content',
        'No permissions to delete content'
    ],
    admin: [
        'Full access to all functionalities',
        'Manage user roles and permissions',
        'Create, edit, block, unblock and delete any content',
        'Manage user roles and settings'
    ]
};
