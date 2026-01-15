import {IUser} from './IUser';

export type IArticle = {
    articleId: number;
    title: string;
    content: string;
    thumbnail: string;
    author: IUser;
    date: Date;
    _id?: string;
    status?: string;
};
