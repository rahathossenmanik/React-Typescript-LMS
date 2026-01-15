import {ForwardedRef, forwardRef} from 'react';
import {Container, Row, Col} from 'react-bootstrap';

const VideoPreview = (props: VideoPreviewProps, ref: ForwardedRef<HTMLVideoElement>) => {
    const {videoUrl, thumbnailUrl} = props;
    return (
        <Container className='video-preview-container'>
            <Row className='justify-content-center'>
                <Col md={8}>
                    <div className='video-wrapper'>
                        <video
                            ref={ref}
                            controls
                            poster={thumbnailUrl} // Optional thumbnail image
                            className='video-preview'
                            style={{width: '100%', height: 'auto'}}
                        >
                            <source src={videoUrl} type='video/mp4' />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default forwardRef(VideoPreview);

export interface VideoPreviewProps {
    videoUrl: string;
    thumbnailUrl: string;
}
