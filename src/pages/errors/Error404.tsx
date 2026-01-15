import {useError} from '../../contexts/ErrorContext';
import ErrorContainer from '../../components/helper/ErrorContainer';

const Error404 = () => {
    const {error} = useError();
    console.log(error);

    return (
        <ErrorContainer
            code={404}
            message={
                error?.response?.data?.message ||
                error?.response?.statusText ||
                error?.message ||
                'Oops! The page you are looking for does not exist.'
            }
        />
    );
};

export default Error404;
