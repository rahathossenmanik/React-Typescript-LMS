import {useError} from '../../contexts/ErrorContext';
import ErrorContainer from '../../components/helper/ErrorContainer';

const Error403 = () => {
    const {error} = useError();

    return (
        <ErrorContainer
            code={403}
            message={
                error?.response?.data?.message ||
                error?.response?.statusText ||
                error?.message ||
                'This page is blocked or restricted.'
            }
        />
    );
};

export default Error403;
