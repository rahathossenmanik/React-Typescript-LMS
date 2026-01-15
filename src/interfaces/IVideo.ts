import {IUser} from './IUser';

export type IVideo = {
    videoId: number;
    title: string;
    url: string;
    lengthInSeconds: number;
    lecturer: string;
    author: IUser;
    description: string;
    tags: string[];
    viewCount: number;
    thumbnail: string;
    publishedDate: Date;
    _id?: string;
    status?: string;
};
