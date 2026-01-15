import {Role} from '../enum/roles';

const All = [Role.User, Role.Writer, Role.Instructor, Role.Moderator, Role.Admin, Role.SuperAdmin];
const Bloggers = [Role.Writer, Role.Instructor, Role.Moderator, Role.Admin, Role.SuperAdmin];
const Teachers = [Role.Instructor, Role.Moderator, Role.Admin, Role.SuperAdmin];
const Panel = [Role.Instructor, Role.Admin, Role.SuperAdmin];
const Admin = [Role.Admin, Role.SuperAdmin];

export const PERMISSIONS = {
    Dashboard: All,
    Article: {
        List: Bloggers,
        Create: Bloggers,
        Update: Bloggers
    },
    Quiz: {
        List: Teachers,
        Create: Panel,
        Update: Teachers,
        Exam: All,
        MyQuiz: All
    },
    Video: {
        List: Teachers,
        Create: Panel,
        Update: Teachers
    },
    Course: {
        List: Teachers,
        Create: Panel,
        Update: Teachers,
        Lesson: All,
        MyCourse: All
    },
    User: {
        List: Admin,
        Manage: Admin,
        Update: All, // Self only
        ChangePass: All // Self only
    }
};
