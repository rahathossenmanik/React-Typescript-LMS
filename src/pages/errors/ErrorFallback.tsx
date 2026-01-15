import {Button, Col, Container, Row} from 'react-bootstrap';
import {useNavigate} from 'react-router-dom';

const ErrorFallback = () => {
    const navigate = useNavigate();

    const onNavigateHome = () => {
        navigate('/', {replace: true});
    };

    return (
        <Container className='body-container-with-menu my-3 d-flex justify-content-center align-items-center'>
            <Row>
                <Col>
                    <h1 className='fw-bold text-danger' style={{fontSize: '4rem'}}>
                        Something went wrong
                    </h1>
                    <p className='lead'>Sorry! It seems there is a bug in the application.</p>
                    <Button variant='primary' className='me-3' onClick={onNavigateHome}>
                        Go to Home
                    </Button>
                </Col>
            </Row>
        </Container>
    );
};

export default ErrorFallback;
