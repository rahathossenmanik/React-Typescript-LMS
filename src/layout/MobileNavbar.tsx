import Offcanvas from 'react-bootstrap/Offcanvas';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../store/store';
import {Nav, Navbar} from 'react-bootstrap';
import {navItems} from './TopNavBar';
import {horizontalLogo} from '../assets/images';
import ConfirmationAlert from '../components/helper/ConfirmationAlert';
import {allPanelNavItems, allUserNavItems} from '../constants/json/menu';
import {To, useLocation, useNavigate} from 'react-router-dom';
import {useEffect, useState} from 'react';
import {permitToSubmitAndQuit} from '../store/slices/courseSlice';
import {Role} from '../constants/enum/roles';

const MobileNavbar = (props: MobileNavbarProps) => {
    const {show, handleCloseSidebar} = props;
    const {
        auth: {
            isAuthenticated,
            user: {role}
        },
        course: {isQuizRunning}
    } = useSelector((state: RootState) => state);
    const location = useLocation();
    const path = location.pathname;
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [userNavItems, setUserNavItems] = useState(allUserNavItems);
    const [panelNavItems, setPanelNavItems] = useState(allPanelNavItems);
    const [showAlert, setShowAlert] = useState(false);
    const [toNavigate, setToNavigate] = useState<To>('');

    useEffect(() => {
        const uNavItems = allUserNavItems?.filter(item => !item?.roles || item?.roles?.includes(role as Role));
        setUserNavItems(uNavItems);

        const pNavItems = allPanelNavItems?.filter(item => !item?.roles || item?.roles?.includes(role as Role));
        setPanelNavItems(pNavItems);
    }, [role]);

    const handlePreNavigate = (path: To) => {
        if (isQuizRunning) {
            handleShow();
            setToNavigate(path);
        } else {
            navigate(path);
        }
    };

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
        <>
            <Offcanvas show={show} onHide={handleCloseSidebar} responsive='sm' className='d-sm-none border-0'>
                <Offcanvas.Header closeButton>
                    <Navbar.Brand onClick={() => handlePreNavigate('/')}>
                        <img src={horizontalLogo} className='navbar-logo cursor-pointer' />
                    </Navbar.Brand>
                </Offcanvas.Header>
                <Offcanvas.Body className='p-0'>
                    <Nav className='bg-dark text-white flex-column list-unstyled text-start nav-pills h-100 py-3 mb-n5'>
                        <>
                            <p className='me-2 mb-3 px-4 text-muted small'>Main Menu</p>
                            {navItems?.map(navItem => (
                                <Nav.Link
                                    key={navItem?.href}
                                    onClick={() => handlePreNavigate(navItem?.href)}
                                    active={navItem?.href === path}
                                    className='px-4 text-white'
                                >
                                    {navItem?.label}
                                </Nav.Link>
                            ))}
                        </>
                        {isAuthenticated && (
                            <>
                                {userNavItems?.length > 0 && (
                                    <>
                                        <hr className='text-muted' />
                                        <p className='me-2 px-4 text-muted small'>User Area</p>
                                        {userNavItems?.map(navItem => (
                                            <Nav.Link
                                                key={navItem?.href}
                                                onClick={() => handlePreNavigate(navItem?.href)}
                                                active={navItem?.href === path}
                                                className='px-4 text-white'
                                            >
                                                <navItem.icon className='me-2' />
                                                {navItem?.label}
                                            </Nav.Link>
                                        ))}
                                    </>
                                )}
                                {panelNavItems?.length > 0 && (
                                    <>
                                        <hr className='text-muted' />
                                        <p className='me-2 px-4 text-muted small'>Panel Area</p>
                                        {panelNavItems?.map(navItem => (
                                            <Nav.Link
                                                key={navItem?.href}
                                                onClick={() => handlePreNavigate(navItem?.href)}
                                                active={navItem?.href === path}
                                                className='px-4 text-white'
                                            >
                                                <navItem.icon className='me-2' />
                                                {navItem?.label}
                                            </Nav.Link>
                                        ))}
                                    </>
                                )}
                            </>
                        )}
                        <ConfirmationAlert
                            show={showAlert}
                            handleClose={handleClose}
                            handleConfirm={handleConfirm}
                            title='Quit Quiz?'
                            message='Are you sure to quit the quiz? If you quit it will be counted as fail and you cannot retake again.'
                            confirmText='Submit & Quit'
                            confirmButtonVariant='danger'
                        />
                    </Nav>
                </Offcanvas.Body>
            </Offcanvas>
        </>
    );
};

export default MobileNavbar;

interface MobileNavbarProps {
    show: boolean;
    handleCloseSidebar: () => void;
}
