import {BrowserRouter as Router} from 'react-router-dom';
import {Container} from 'react-bootstrap';
import MainLayout from './layout/MainLayout';

import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/css/global.css';

function App() {
    return (
        <Router>
            <Container fluid className='p-0'>
                <MainLayout />
            </Container>
        </Router>
    );
}

export default App;
