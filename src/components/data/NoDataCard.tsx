import {Card} from 'react-bootstrap';

const NoDataCard = () => {
    return (
        <Card className='w-100 text-center p-4 my-5 border-0 shadow' style={{minHeight: '100px'}}>
            <Card.Body>
                <Card.Title>
                    <h4>No Data Found</h4>
                </Card.Title>
                <Card.Text>It seems like there's nothing here to display.</Card.Text>
            </Card.Body>
        </Card>
    );
};

export default NoDataCard;
