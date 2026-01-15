import {useEffect} from 'react';
import {useNavigate} from 'react-router-dom';

const ErrorBoundary = (props: ErrorBoundaryProps) => {
    const {children} = props;
    const navigate = useNavigate();

    useEffect(() => {
        const handleError = () => {
            navigate('/error', {replace: true});
        };
        window.addEventListener('error', handleError);

        return () => {
            window.removeEventListener('error', handleError);
        };
    }, []);

    return children;
};

export default ErrorBoundary;

export interface ErrorBoundaryProps {
    children: JSX.Element;
    fallback: JSX.Element;
}
