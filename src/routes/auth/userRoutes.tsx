import {PERMISSIONS} from '../../constants/json/permissions';
import {IRoute} from '../../interfaces/IRoute';
import ChangePassword from '../../pages/users/ChangePassword';
import ProfileUpdate from '../../pages/users/ProfileUpdate';
import UserList from '../../pages/users/UserList';
import UserManagement from '../../pages/users/UserManagement';

export const userRoutes: IRoute[] = [
    {path: 'list', element: <UserList />, title: 'User List', roles: PERMISSIONS.User.List},
    {
        path: 'manage/:userId',
        element: <UserManagement />,
        title: 'User Management',
        roles: PERMISSIONS.User.Manage
    },
    {
        path: 'profile',
        element: <ProfileUpdate />,
        title: 'Update User',
        roles: PERMISSIONS.User.Update
    },
    {
        path: 'change-password',
        element: <ChangePassword />,
        title: 'Change Password',
        roles: PERMISSIONS.User.ChangePass
    }
];
