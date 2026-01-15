import {RouteObject} from 'react-router-dom';
import {Role} from '../constants/enum/roles';

export interface IRoute extends RouteObject {
    title?: string;
    roles?: Role[];
    children?: IRoute[];
}
