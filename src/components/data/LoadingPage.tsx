import React from 'react';
import {Spinner, Container, Row, Col} from 'react-bootstrap';

const LoadingPage: React.FC = () => {
    return (
        <Container fluid className='vh-100 d-flex justify-content-center align-items-center'>
            <Row>
                <Col className='text-center'>
                    <Spinner animation='border' role='status'>
                        <span className='visually-hidden'>Loading...</span>
                    </Spinner>
                    <div className='mt-3'>Loading, please wait...</div>
                </Col>
            </Row>
        </Container>
    );
};

export default LoadingPage;
