import {PERMISSIONS} from '../../constants/json/permissions';
import {IRoute} from '../../interfaces/IRoute';
import ArticleEditor from '../../pages/articles/ArticleEditor';
import ArticleList from '../../pages/articles/ArticleList';

export const articleRoutes: IRoute[] = [
    {
        path: 'list',
        element: <ArticleList />,
        title: 'Article List',
        roles: PERMISSIONS.Article.List
    },
    {
        path: 'new',
        element: <ArticleEditor />,
        title: 'New Article',
        roles: PERMISSIONS.Article.Create
    },
    {
        path: 'update/:articleId',
        element: <ArticleEditor />,
        title: 'Update Article',
        roles: PERMISSIONS.Article.Update
    }
];
