import {useEffect, useState} from 'react';
import {Card, Col, Container, Row} from 'react-bootstrap';
import {IVideo} from '../../../interfaces/IVideo';
import {VIDEO_API} from '../../../constants/api/videoEndpoints';
import LoadingPage from '../../../components/data/LoadingPage';
import useDocumentTitle from '../../../hooks/useDocumentTitle';
import useAPI from '../../../hooks/useAPI';

const CourseVideo = (props: CourseVideoProps) => {
    const {videoId} = props;
    const {get, isLoading} = useAPI();
    const [video, setVideo] = useState<IVideo>({} as IVideo);

    useEffect(() => {
        const getVideoByVideoId = async () => {
            const res = await get<IVideo>(VIDEO_API.get_by_video_id(videoId));
            res && setVideo(res);
        };

        getVideoByVideoId();
    }, [videoId]);

    useDocumentTitle(video?.title);

    if (isLoading) return <LoadingPage />;
    return (
        <Container className='my-3'>
            <Row>
                <Col xs='12' className='mt-3'>
                    <Card className='border-0'>
                        <Card.Body>
                            <Card.Title>
                                <h1>{video?.title}</h1>
                            </Card.Title>

                            <Row className='justify-content-center mt-5 pt-5'>
                                <Col md={10}>
                                    <video controls poster={video?.thumbnail} style={{width: '100%', height: 'auto'}}>
                                        <source src={video?.url} type='video/mp4' />
                                        Your browser does not support the video tag.
                                    </video>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default CourseVideo;

export interface CourseVideoProps {
    videoId: number;
}
