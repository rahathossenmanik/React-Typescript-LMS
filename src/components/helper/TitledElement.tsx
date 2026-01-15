import {IRoute} from '../../interfaces/IRoute';
import useDocumentTitle from '../../hooks/useDocumentTitle';

const TitledElement = (props: TitledElementProps) => {
    const {
        route: {element, title}
    } = props;
    useDocumentTitle(title);

    return element;
};

export default TitledElement;

interface TitledElementProps {
    route: IRoute;
}
