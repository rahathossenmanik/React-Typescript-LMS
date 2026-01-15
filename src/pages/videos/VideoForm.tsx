import {Form, Button, Row, Col, Container, Card} from 'react-bootstrap';
import Input from '../../components/form/Input';
import useForm from '../../hooks/useForm';
import {FormEvent, useEffect, useRef, useState} from 'react';
import {useLocation, useNavigate} from 'react-router-dom';
import {RootState} from '../../store/store';
import {useSelector} from 'react-redux';
import {VIDEO_API} from '../../constants/api/videoEndpoints';
import VideoPreview from './VideoPreview';
import {IVideo} from '../../interfaces/IVideo';
import {videoUrlValidation} from '../../helpers/validations';
import useAPI from '../../hooks/useAPI';
import FileUpload from '../../components/form/FileUpload';

const VideoForm = () => {
    const {post, put, isLoading} = useAPI();
    const navigate = useNavigate();
    const location = useLocation();
    const {state: video} = location as {state: IVideo};

    const initialValues = {
        title: video?.title || '',
        url: video?.url || '',
        lecturer: video?.lecturer || '',
        description: video?.description || '',
        tags: video?.tags || '',
        viewCount: video?.viewCount || ''
    };
    const {title, url, lecturer} = initialValues;

    const {values, isValid, handleChange} = useForm(initialValues);
    const {user} = useSelector((state: RootState) => state.auth);
    const [validated, setValidated] = useState(false);
    const [duration, setDuration] = useState<number>(0);
    const [thumbnail, setThumbnail] = useState<string>(video?.thumbnail);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (!video) {
            navigate('/video/new', {replace: true});
        }
    }, [video, navigate]);

    useEffect(() => {
        const videoElement = videoRef.current;
        if (videoElement) {
            // Triggered when metadata is loaded (duration becomes available)
            videoElement.onloadedmetadata = () => {
                setDuration(videoElement.duration);
            };
            // Set video source
            videoElement.src = values?.url;
        }
    }, [values?.url]);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        const form = event.currentTarget;
        event.preventDefault();
        event.stopPropagation();
        const isValid = form.checkValidity() === true;
        setValidated(true);
        if (isValid) {
            await onSubmit();
        }
    };

    const onThumbnailChange = (url: string) => {
        url && setThumbnail(url);
    };

    const onSubmit = async () => {
        if (isValid) {
            const payload = {
                ...values,
                thumbnail,
                lengthInSeconds: duration,
                videoId: video?.videoId || undefined,
                author: video?.author || user?._id,
                publishedDate: video?.publishedDate || new Date()
            };

            const _id = video?._id;
            const res = _id ? await put(VIDEO_API.edit(_id), payload) : await post(VIDEO_API.create(), payload);
            res && navigate('/video/list');
        }
    };

    return (
        <Container className='my-3'>
            <Row>
                <Col xs='12' className='mt-3'>
                    <Card className='border-0'>
                        <Card.Body>
                            <Form noValidate validated={validated} onSubmit={handleSubmit}>
                                <Input
                                    name='title'
                                    label='Video Title'
                                    placeholder='Enter video title'
                                    initialValue={title}
                                    onChange={handleChange}
                                    isRequired
                                />
                                <Input
                                    name='url'
                                    label='Video URL'
                                    placeholder='Enter video url'
                                    initialValue={url}
                                    onChange={handleChange}
                                    validation={videoUrlValidation}
                                    isRequired
                                />
                                <FileUpload label='Thumbnail' onChange={onThumbnailChange} isRequired />

                                <Row>
                                    <Col md={6}>
                                        <Input
                                            name='lecturer'
                                            label='Lecturer Name'
                                            placeholder='Enter lecturer name'
                                            initialValue={lecturer}
                                            onChange={handleChange}
                                            isRequired
                                        />
                                    </Col>
                                </Row>

                                <Row className='mt-3'>
                                    <VideoPreview
                                        ref={videoRef}
                                        videoUrl={values?.url as string}
                                        thumbnailUrl={thumbnail}
                                    />
                                </Row>

                                <Row className='mt-3'>
                                    <Button
                                        type='submit'
                                        variant='primary'
                                        size='lg'
                                        className='mt-5'
                                        disabled={isLoading}
                                    >
                                        Save Video
                                    </Button>
                                </Row>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default VideoForm;
