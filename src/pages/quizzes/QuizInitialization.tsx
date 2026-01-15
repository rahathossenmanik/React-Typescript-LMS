import {Button, Card, Container} from 'react-bootstrap';

interface QuizInitializationProps {
    onStartQuiz: () => void;
}

const QuizInitialization = (props: QuizInitializationProps) => {
    const {onStartQuiz} = props;

    return (
        <Container className='d-flex justify-content-center align-items-center mt-5 pt-5'>
            <Card className='border-0 shadow px-3' style={{width: '100%', maxWidth: '600px'}}>
                <Card.Body>
                    <Card.Title>
                        <h2 className='text-danger text-center py-3'>ATTENTION !!!</h2>
                    </Card.Title>
                    <Card.Text>
                        Are you ready to begin the quiz? Once you start, the countdown will begin, and you'll need to
                        complete all questions within the allotted time.
                        <br />
                        <br />
                        Please ensure you are fully prepared, as you cannot pause or restart the quiz once it has begun.
                        Additionally, make sure your internet connection is stable to avoid any disruptions.
                        <br />
                        <br />
                        Please be aware that any disruption, cancellation, or failure to complete the quiz will be
                        considered as a failed attempt, and you will not be allowed to retake this quiz.
                        <br />
                        <br />
                        If the allotted time expires, the quiz will be automatically submitted with your current
                        answers. If you achieve the required passing grade, your score will be recorded.
                        <br />
                        <br />
                        Take a moment to review any notes or materials you may need before proceeding. Click 'Start
                        Quiz' only when you're ready to begin. Good luck!
                    </Card.Text>
                    <div className='d-flex justify-content-center mt-4'>
                        <Button variant='primary' onClick={onStartQuiz}>
                            Start Quiz
                        </Button>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default QuizInitialization;
