import {
    FaBook,
    FaBookOpen,
    FaCheckSquare,
    FaClipboardCheck,
    FaFileAlt,
    // FaPhotoVideo,
    // FaReadme,
    FaTachometerAlt,
    FaUser,
    FaVideo
} from 'react-icons/fa';
import {Role} from '../enum/roles';

export const allUserNavItems = [
    {
        href: '/',
        label: 'Dashboard',
        icon: FaTachometerAlt,
        roles: [Role.User, Role.Writer, Role.Instructor, Role.Moderator, Role.Admin, Role.SuperAdmin]
    },
    {
        href: '/course/my-courses',
        label: 'My Courses',
        icon: FaBookOpen,
        roles: [Role.User, Role.Writer, Role.Instructor, Role.Moderator, Role.Admin, Role.SuperAdmin]
        // },
        // {
        //     href: '/articles',
        //     label: 'My Articles',
        //     icon: FaReadme,
        //     roles: [Role.User, Role.Writer, Role.Instructor, Role.Moderator, Role.Admin, Role.SuperAdmin]
    },
    {
        href: '/quiz/my-quizzes',
        label: 'My Quizzes',
        icon: FaClipboardCheck,
        roles: [Role.User, Role.Writer, Role.Instructor, Role.Moderator, Role.Admin, Role.SuperAdmin]
        // },
        // {
        //     href: '/videos',
        //     label: 'My Videos',
        //     icon: FaPhotoVideo,
        //     roles: [Role.User, Role.Writer, Role.Instructor, Role.Moderator, Role.Admin, Role.SuperAdmin]
    }
];

export const allPanelNavItems = [
    {
        href: '/course/list',
        label: 'Courses',
        icon: FaBook,
        roles: [Role.Instructor, Role.Moderator, Role.Admin, Role.SuperAdmin]
    },
    {
        href: '/article/list',
        label: 'Articles',
        icon: FaFileAlt,
        roles: [Role.Writer, Role.Instructor, Role.Moderator, Role.Admin, Role.SuperAdmin]
    },
    {
        href: '/quiz/list',
        label: 'Quizzes',
        icon: FaCheckSquare,
        roles: [Role.Instructor, Role.Moderator, Role.Admin, Role.SuperAdmin]
    },
    {
        href: '/video/list',
        label: 'Videos',
        icon: FaVideo,
        roles: [Role.Instructor, Role.Moderator, Role.Admin, Role.SuperAdmin]
    },
    {
        href: '/user/list',
        label: 'Users',
        icon: FaUser,
        roles: [Role.Admin, Role.SuperAdmin]
    }
];
