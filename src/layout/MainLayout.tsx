import {useEffect, useState} from 'react';
import {RootState} from '../store/store';
import {useDispatch, useSelector} from 'react-redux';
import {postLogout, preLogin} from '../helpers/authHelper';
import {login, logout, saveUser} from '../store/slices/authSlice';
import LoggedInLayout from './LoggedInLayout';
import PublicLayout from './PublicLayout';
import {ErrorProvider} from '../contexts/ErrorContext';
import LoadingPage from '../components/data/LoadingPage';
import MobileNavbar from './MobileNavbar';
import TopNavBar from './TopNavBar';
import {ToasterProvider} from '../contexts/ToasterContext';

const MainLayout = () => {
    const dispatch = useDispatch();
    const {isAuthenticated} = useSelector((state: RootState) => state.auth);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    // Smaller screen menu handling
    const [show, setShow] = useState(false);

    const handleCloseSidebar = () => setShow(false);
    const toggleSidebar = () => setShow(prev => !prev);

    // Check Login Validity on App Load
    useEffect(() => {
        setIsLoading(true);
        const accessToken = localStorage.getItem('accessToken');
        const decoded = preLogin(accessToken);
        if (decoded) {
            dispatch(saveUser(decoded));
            dispatch(login());
        } else {
            dispatch(logout());
            postLogout();
        }
        setIsLoading(false);
    }, []);

    if (isLoading) return <LoadingPage />;

    return (
        <ErrorProvider>
            <ToasterProvider>
                <TopNavBar toggleSidebar={toggleSidebar} />
                {isAuthenticated ? <LoggedInLayout /> : <PublicLayout />}
                <MobileNavbar show={show} handleCloseSidebar={handleCloseSidebar} />
            </ToasterProvider>
        </ErrorProvider>
    );
};

export default MainLayout;
