import {IVideo} from './IVideo';
import {IQuiz} from './IQuiz';
import {IArticle} from './IArticle';
import {CONTENT_TYPE} from '../constants/enum/contentType';
import {IUser} from './IUser';

export type ICourse = {
    courseId: number;
    title: string;
    numArticles: number;
    numVideos: number;
    numQuizzes: number;
    instructor: IUser;
    numStudents: number;
    level: string;
    timeline: number;
    courseIndex: IModule[][];
    thumbnail: string;
    date: Date;
    isEnrolled?: boolean;
    _id?: string;
    status?: string;
};

export interface IModule {
    contentId: IArticle & IQuiz & IVideo;
    contentType: CONTENT_TYPE;
    isCompleted?: boolean;
}

export interface Progress {
    weekNo: number;
    moduleNo: number;
    isCompleted: boolean;
}
