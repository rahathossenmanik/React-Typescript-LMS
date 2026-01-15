import {memo} from 'react';
import {Button, Nav} from 'react-bootstrap';

const NavAuthButtons = () => {
    return (
        <div className='d-flex'>
            <Nav.Link href='/registration' className='ps-2'>
                <Button variant='light'>Register</Button>
            </Nav.Link>
            <Nav.Link href='/login' className='ps-2'>
                <Button>Login</Button>
            </Nav.Link>
        </div>
    );
};

export default memo(NavAuthButtons);
