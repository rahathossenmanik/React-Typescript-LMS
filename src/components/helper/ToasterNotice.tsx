import {Toast} from 'react-bootstrap';
import {FaInfoCircle} from 'react-icons/fa';

const ToasterNotice = (props: ToasterNoticeProps) => {
    const {show, onClose, type, message, delay = 3000} = props;

    const typeWiseClass = () => {
        switch (type) {
            case 'error':
                return 'border-danger';
            case 'danger':
                return 'border-danger';
            case 'success':
                return 'border-success';
            case 'warning':
                return 'border-warning';
            case 'info':
                return 'border-info';
            default:
                return 'border-primary';
        }
    };

    const typeWiseTextClass = () => {
        switch (type) {
            case 'error':
                return 'text-danger';
            case 'danger':
                return 'text-danger';
            case 'success':
                return 'text-success';
            case 'warning':
                return 'text-warning';
            case 'info':
                return 'text-info';
            default:
                return 'text-primary';
        }
    };

    const typeWiseTitle = () => {
        switch (type) {
            case 'error':
                return 'Error!';
            case 'danger':
                return 'Invalid!';
            case 'success':
                return 'Success!';
            case 'warning':
                return 'Success!';
            case 'info':
                return 'Info!';
            default:
                return 'OK!';
        }
    };

    return (
        <>
            <Toast
                className={`bg-white d-inline-block m-3 border-0 border-bottom border-5 ${typeWiseClass()}`}
                style={{position: 'fixed', top: '5%', right: '2%', zIndex: 1099}}
                onClose={onClose}
                show={show}
                delay={delay}
                autohide
            >
                <Toast.Header className={`${typeWiseTextClass()} border-0`}>
                    <FaInfoCircle size={20} className='my-auto' />
                    <strong className='me-auto ms-2'>{typeWiseTitle()}</strong>
                </Toast.Header>
                <Toast.Body className=''>{message}</Toast.Body>
            </Toast>
        </>
    );
};

export default ToasterNotice;

export interface ToasterNoticeProps {
    show: boolean;
    onClose: () => void;
    type: 'error' | 'success' | 'danger' | 'warning' | 'info' | 'primary';
    message: string;
    delay?: number;
}
