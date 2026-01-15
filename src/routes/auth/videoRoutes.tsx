import {PERMISSIONS} from '../../constants/json/permissions';
import {IRoute} from '../../interfaces/IRoute';
import VideoForm from '../../pages/videos/VideoForm';
import VideoList from '../../pages/videos/VideoList';

export const videoRoutes: IRoute[] = [
    {
        path: 'list',
        element: <VideoList />,
        title: 'Video List',
        roles: PERMISSIONS.Video.List
    },
    {
        path: 'new',
        element: <VideoForm />,
        title: 'New Video',
        roles: PERMISSIONS.Video.Create
    },
    {
        path: 'update/:videoId',
        element: <VideoForm />,
        title: 'Update Video',
        roles: PERMISSIONS.Video.Update
    }
];
