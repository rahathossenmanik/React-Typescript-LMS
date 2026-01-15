import {Container, Nav, Navbar} from 'react-bootstrap';
import {horizontalLogo} from '../assets/images';
import './layout.css';
import ProfileDropdown from './ProfileDropdown';
import NavAuthButtons from './NavAuthButtons';
import ConfirmationAlert from '../components/helper/ConfirmationAlert';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../store/store';
import {permitToSubmitAndQuit} from '../store/slices/courseSlice';
import {To, useNavigate} from 'react-router-dom';
import {memo, useCallback, useState} from 'react';
import {FaBars} from 'react-icons/fa';

const TopNavBar = (props: TopNavBarProps) => {
    const {toggleSidebar} = props;
    const navigate = useNavigate();
    const {
        auth: {isAuthenticated},
        course: {isQuizRunning}
    } = useSelector((state: RootState) => state);
    const dispatch = useDispatch();
    const [showAlert, setShowAlert] = useState(false);
    const [toNavigate, setToNavigate] = useState<To>('');

    const handlePreNavigate = useCallback((path: To) => {
        if (isQuizRunning) {
            handleShow();
            setToNavigate(path);
        } else {
            navigate(path);
        }
    }, []);

    const handleConfirm = () => {
        dispatch(permitToSubmitAndQuit(toNavigate));
        handleClose();
    };

    const handleClose = () => {
        setToNavigate('');
        setShowAlert(false);
    };

    const handleShow = () => setShowAlert(true);

    return (
        <Navbar className='py-3 shadow-sm shadow-bottom'>
            <Container>
                <FaBars size={24} className='d-block d-sm-none cursor-pointer me-3' onClick={toggleSidebar} />
                <Navbar.Brand /*href='/'*/ onClick={() => handlePreNavigate('/')}>
                    <img src={horizontalLogo} className='navbar-logo' />
                </Navbar.Brand>
                <Nav className='hidden-on-small-screen fs-5 w-100'>
                    {navItems?.map(navItem => (
                        <Nav.Link
                            key={navItem?.href}
                            // href={navItem?.href}
                            onClick={() => handlePreNavigate(navItem?.href)}
                            className='px-3'
                        >
                            {navItem?.label}
                        </Nav.Link>
                    ))}
                </Nav>
                {isAuthenticated ? <ProfileDropdown handlePreNavigate={handlePreNavigate} /> : <NavAuthButtons />}
            </Container>
            <ConfirmationAlert
                show={showAlert}
                handleClose={handleClose}
                handleConfirm={handleConfirm}
                title='Quit Quiz?'
                message='Are you sure to quit the quiz? If you quit it will be counted as fail and you cannot retake again.'
                confirmText='Submit & Quit'
                confirmButtonVariant='danger'
            />
        </Navbar>
    );
};

export default memo(TopNavBar);

interface TopNavBarProps {
    toggleSidebar: () => void;
}

export const navItems = [
    {
        href: '/courses',
        label: 'Courses'
    },
    {
        href: '/articles',
        label: 'Articles'
    },
    {
        href: '/quizzes',
        label: 'Quizzes'
    }
];
