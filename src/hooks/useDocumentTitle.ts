import {useEffect} from 'react';

const useDocumentTitle = (title: string = '') => {
    useEffect(() => {
        document.title = title + ' | Know to Share';
    }, [title]);
};

export default useDocumentTitle;
