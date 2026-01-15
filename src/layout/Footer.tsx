import {Container, Nav, Navbar} from 'react-bootstrap';
import {horizontalLogo} from '../assets/images';
import './layout.css';
import {memo} from 'react';

const Footer = () => {
    return (
        <Navbar className='py-3 shadow-lg shadow-top'>
            <Container>
                <Navbar.Brand>
                    <img src={horizontalLogo} className='navbar-logo' />
                </Navbar.Brand>
                <Nav className='me-auto justify-content-end fs-5 w-100'>&copy; Know2Share</Nav>
            </Container>
        </Navbar>
    );
};

export default memo(Footer);
