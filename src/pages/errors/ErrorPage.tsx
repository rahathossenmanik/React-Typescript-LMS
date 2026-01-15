import {useError} from '../../contexts/ErrorContext';
import ErrorContainer from '../../components/helper/ErrorContainer';

const ErrorPage = () => {
    const {error} = useError();

    return (
        <ErrorContainer
            code={error?.response?.data?.statusCode || error?.response?.status || error?.code || 'Unknown Error'}
            message={
                error?.response?.data?.message ||
                error?.response?.statusText ||
                error?.message ||
                'Sorry! Something went wrong.'
            }
        />
    );
};

export default ErrorPage;
