import {useState, useEffect} from 'react';
import {Badge} from 'react-bootstrap';
import {FaClock} from 'react-icons/fa';

const CountdownTimer = (props: CountdownTimerProps) => {
    const {timeLimit, onTimeUp} = props;
    const [timeLeft, setTimeLeft] = useState(timeLimit);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prevTime => {
                if (prevTime <= 1) {
                    clearInterval(timer);
                    onTimeUp();
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [onTimeUp]);

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60);
        const seconds = time % 60;
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    return (
        <div className='timer'>
            <Badge bg='danger' className='fs-5'>
                <FaClock className='me-2' />
                Time Left: {formatTime(timeLeft)}
            </Badge>
        </div>
    );
};

export default CountdownTimer;

export interface CountdownTimerProps {
    timeLimit: number;
    onTimeUp: () => void;
}
