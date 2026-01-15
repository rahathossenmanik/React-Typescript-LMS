import {IUser} from './IUser';

export type IQuiz = {
    quizId: number;
    title: string;
    numQuestions: number;
    timeLimit: number;
    level: string;
    passGrade: number;
    questions: IQuestion[];
    thumbnail: string;
    instructor: IUser;
    date: Date;
    isFinished?: boolean;
    _id?: string;
    status?: string;
};

export type IQuestion = {
    question: string;
    options: string[];
    answer: string;
    _id?: string;
};

export interface IQuizCompleteResponse {
    isPassed: boolean;
    score: number;
    passGrade: number;
    totalQuestions: number;
    correctAnswers: number;
    userAnswers: {
        question: string;
        answer: string | number;
        _id?: string;
    }[];
    questions: IQuestion[];
}

export interface IQuizCompletionCheckResponse {
    isFinished: boolean;
    isStarted?: boolean;
    quizHistory: IQuizCompleteResponse | null;
}
