import {PERMISSIONS} from '../../constants/json/permissions';
import {IRoute} from '../../interfaces/IRoute';
import CourseLayout from '../../layout/CourseLayout';
import CourseEditor from '../../pages/courses/CourseEditor';
import CourseList from '../../pages/courses/CourseList';
import MyCourses from '../../pages/courses/MyCourses';

export const courseRoutes: IRoute[] = [
    {
        path: 'list',
        element: <CourseList />,
        title: 'Course List',
        roles: PERMISSIONS.Course.List
    },
    {
        path: 'new',
        element: <CourseEditor />,
        title: 'New Course',
        roles: PERMISSIONS.Course.Create
    },
    {
        path: 'update/:courseId',
        element: <CourseEditor />,
        title: 'Update Course',
        roles: PERMISSIONS.Course.Update
    },
    {
        path: 'lessons',
        element: <CourseLayout />,
        title: 'Course Lesson',
        roles: PERMISSIONS.Course.Lesson
    },
    {
        path: 'my-courses',
        element: <MyCourses />,
        title: 'My Courses',
        roles: PERMISSIONS.Course.MyCourse
    }
];
