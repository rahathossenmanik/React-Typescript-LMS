import {useError} from '../../contexts/ErrorContext';
import ErrorContainer from '../../components/helper/ErrorContainer';

const Error500 = () => {
    const {error} = useError();

    return (
        <ErrorContainer
            code={500}
            message={
                error?.response?.data?.message ||
                error?.response?.statusText ||
                error?.message ||
                'Sorry! Service is not available at the moment.'
            }
        />
    );
};

export default Error500;
