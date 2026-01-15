import {Button, Dropdown} from 'react-bootstrap';
import {FaUser} from 'react-icons/fa';
import {useDispatch} from 'react-redux';
import {logout} from '../store/slices/authSlice';
import {postLogout} from '../helpers/authHelper';
import {To} from 'react-router-dom';
import {memo, useState} from 'react';
import ConfirmationAlert from '../components/helper/ConfirmationAlert';

const ProfileDropdown = (props: IProfileDropdownProps) => {
    const {handlePreNavigate} = props;
    const dispatch = useDispatch();
    const [showAlert, setShowAlert] = useState(false);

    const onLogout = () => {
        dispatch(logout());
        postLogout();
    };

    const handleLogout = () => {
        handleShow();
    };

    const handleConfirm = () => {
        onLogout();
    };

    const handleClose = () => {
        setShowAlert(false);
    };

    const handleShow = () => setShowAlert(true);

    return (
        <>
            <Dropdown align='end' className='p-2'>
                <Dropdown.Toggle variant='outline'>
                    <FaUser />
                </Dropdown.Toggle>
                <Dropdown.Menu className='border-0 shadow'>
                    <Dropdown.Item onClick={() => handlePreNavigate('/user/profile')} className='py-2'>
                        Profile
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => handlePreNavigate('/user/change-password')} className='py-2'>
                        Change Password
                    </Dropdown.Item>
                    <Dropdown.Item as={Button} onClick={handleLogout} className='text-danger rounded-0 py-2'>
                        Logout
                    </Dropdown.Item>
                </Dropdown.Menu>
            </Dropdown>
            <ConfirmationAlert
                show={showAlert}
                handleClose={handleClose}
                handleConfirm={handleConfirm}
                title='Log out?'
                message='Are you sure to log out the application?'
                confirmText='Logout'
                confirmButtonVariant='danger'
            />
        </>
    );
};

export default memo(ProfileDropdown);

export interface IProfileDropdownProps {
    handlePreNavigate: (path: To) => void;
}
