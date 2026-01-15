import {Nav} from 'react-bootstrap';
import {To, useNavigate, useParams} from 'react-router-dom';
import {Fragment, memo, useState} from 'react';
import {ICourse} from '../interfaces/ICourse';
import {CONTENT_TYPE} from '../constants/enum/contentType';
import {FaCheck, FaCheckSquare, FaFileAlt, FaGlobe, FaVideo} from 'react-icons/fa';
import ConfirmationAlert from '../components/helper/ConfirmationAlert';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../store/store';
import {permitToSubmitAndQuit} from '../store/slices/courseSlice';

const CourseSidebar = (props: CourseSidebarProps) => {
    const {course} = props;
    const indexes = course?.courseIndex;
    const navigate = useNavigate();
    const {
        course: {isQuizRunning}
    } = useSelector((state: RootState) => state);
    const dispatch = useDispatch();
    const params = useParams();
    const {courseId = '', weekNo = '', moduleNo = ''} = params;
    // const [indexes, setIndexes] = useState<IModule[][]>([]);
    const [showAlert, setShowAlert] = useState(false);
    const [toNavigate, setToNavigate] = useState<To>('');

    const getModuleIcon = (contentType: string = '') => {
        switch (contentType) {
            case CONTENT_TYPE.Article:
                return <FaFileAlt />;
            case CONTENT_TYPE.Video:
                return <FaVideo />;
            case CONTENT_TYPE.Quiz:
                return <FaCheckSquare />;
            default:
                return <FaGlobe />;
        }
    };

    const handlePreNavigate = (path: To) => {
        if (isQuizRunning) {
            handleShow();
            setToNavigate(path);
        } else {
            navigate(path);
        }
    };

    const handleConfirm = () => {
        dispatch(permitToSubmitAndQuit(toNavigate));
        handleClose();
    };

    const handleClose = () => {
        setToNavigate('');
        setShowAlert(false);
    };

    const handleShow = () => setShowAlert(true);

    return (
        <Nav className='list-unstyled text-start nav-pills'>
            {indexes?.length > 0 &&
                indexes?.map((week, i) => (
                    <Fragment key={i}>
                        <p className='me-2 px-4 text-muted small mt-4 mb-2'>{`Week - ${i + 1}`}</p>
                        {week?.map((module, j) => (
                            <Nav.Link
                                key={module?.contentId?._id}
                                // href={`/course/lessons/${courseId}/${i + 1}/${j + 1}`}
                                onClick={() => handlePreNavigate(`/course/lessons/${courseId}/${i + 1}/${j + 1}`)}
                                active={Number(weekNo) === i + 1 && Number(moduleNo) === j + 1}
                                className='px-3 text-dark w-100 d-flex justify-content-between align-items-center'
                            >
                                <div>
                                    {getModuleIcon(module?.contentType)}
                                    <span className='ms-2'>{module?.contentId?.title}</span>
                                </div>
                                {module?.isCompleted && <FaCheck size={16} className='ms-2' />}
                            </Nav.Link>
                        ))}
                        <ConfirmationAlert
                            show={showAlert}
                            handleClose={handleClose}
                            handleConfirm={handleConfirm}
                            title='Quit Quiz?'
                            message='Are you sure to quit the quiz? If you quit it will be counted as fail and you cannot retake again.'
                            confirmText='Submit & Quit'
                            confirmButtonVariant='danger'
                        />
                    </Fragment>
                ))}
        </Nav>
    );
};

export default memo(CourseSidebar);

interface CourseSidebarProps {
    course: ICourse;
}
