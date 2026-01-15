const IntroSection = () => {
    return (
        <div className='p-5 text-center hero-section landing-container-with-menu'>
            <div className='d-flex justify-content-center align-items-center h-100'>
                <div>
                    <h1 className='mb-3 text-white pt-3 pb-1'>Know & Share Your Knowledge</h1>
                    <h4 className='mb-3 text-secondary pt-1 pb-3'>
                        Increase you knowledge domain by sharing with everyone and learning from courses, articles and
                        videos.
                    </h4>
                    <div className='d-flex justify-content-center align-items-center h-100 py-3'>
                        <a className='btn btn-warning btn-lg mx-4' href='#courses' role='button'>
                            Courses
                        </a>
                        <a className='btn btn-danger btn-lg mx-4' href='#articles' role='button'>
                            Articles
                        </a>
                        <a className='btn btn-light btn-lg mx-4' href='#quizzes' role='button'>
                            Quizzes
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IntroSection;
