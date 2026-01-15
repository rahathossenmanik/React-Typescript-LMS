import {Alert, Button, Col, Container, Row} from 'react-bootstrap';
import {useNavigate} from 'react-router-dom';

const ErrorContainer = (props: ErrorContainerProps) => {
    const {code, message} = props;
    const navigate = useNavigate();

    const onNavigateHome = () => {
        navigate('/', {replace: true});
    };

    return (
        <Container className='body-container-with-menu my-3 d-flex justify-content-center align-items-center'>
            <Row>
                <Col>
                    <h1 className='fw-bold text-danger' style={{fontSize: '8rem'}}>
                        {code}
                    </h1>
                    <Alert variant='danger' className='text-center'>
                        <p className='lead my-auto'>{message}</p>
                    </Alert>
                    <Button variant='primary' size='lg' className='me-3' onClick={onNavigateHome}>
                        Go to Home
                    </Button>
                </Col>
            </Row>
        </Container>
    );
};

export default ErrorContainer;

export interface ErrorContainerProps {
    code: number | string;
    message: string;
}
