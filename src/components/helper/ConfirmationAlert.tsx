import {Modal, Button, ButtonProps} from 'react-bootstrap';

const ConfirmationAlert = (props: ConfirmationAlertProps) => {
    const {
        show,
        handleClose,
        handleConfirm,
        title,
        message,
        confirmText = 'Confirm',
        cancelText = 'Cancel',
        confirmButtonVariant = 'danger',
        cancelButtonVariant = 'secondary'
    } = props;
    return (
        <Modal show={show} onHide={handleClose} centered backdropClassName='opacity-25'>
            <Modal.Header closeButton>
                <Modal.Title>{title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>{message}</Modal.Body>
            <Modal.Footer className='justify-content-between border-0'>
                <Button variant={cancelButtonVariant} onClick={handleClose}>
                    {cancelText}
                </Button>
                <Button variant={confirmButtonVariant} onClick={handleConfirm}>
                    {confirmText}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ConfirmationAlert;

export interface ConfirmationAlertProps {
    show: boolean;
    handleClose: () => void;
    handleConfirm: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    confirmButtonVariant?: ButtonProps['variant'];
    cancelButtonVariant?: ButtonProps['variant'];
}
