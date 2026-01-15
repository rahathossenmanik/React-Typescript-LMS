import {Form} from 'react-bootstrap';
import {FaUpload} from 'react-icons/fa';
import {fileToBase64} from '../../helpers/fileHelper';
import {useState} from 'react';
import useAPI from '../../hooks/useAPI';
import {IFile} from '../../interfaces/IFile';
import {FILE_API} from '../../constants/api/fileEndpoints';

const FileUpload = (props: FileUploadProps) => {
    const {label, onChange, isRequired = false} = props;
    const {post} = useAPI();
    const [base64, setBase64] = useState<string | null>(null);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        console.log(file);

        if (file) {
            try {
                const base64String = await fileToBase64(file);
                const payload = {
                    url: base64String,
                    title: 'Video Image'
                };
                const res = await post<IFile>(FILE_API.create(), payload);
                if (res) {
                    setBase64(res?.url);
                    onChange(res?.url);
                }
            } catch (error) {
                console.error('File conversion error:', error);
            }
        }
    };

    return (
        <Form.Group controlId='formFile' className='mb-3 d-flex align-items-end'>
            <Form.Label>
                <div className='mb-2'>
                    {label}
                    {isRequired && <span className='text-danger ms-1'>*</span>}
                </div>
                <div className='px-4 py-2 border shadow-sm rounded'>
                    <FaUpload size={48} />
                    <div>Upload</div>
                </div>
                {!base64 && isRequired && (
                    <Form.Control.Feedback type='invalid'>{`${label} is required!`}</Form.Control.Feedback>
                )}
            </Form.Label>
            <Form.Control type='file' className='d-none' onChange={handleUpload} />
            {base64 && <img src={base64} alt='Uploaded file' height={90} className='m-2' />}
        </Form.Group>
    );
};

export default FileUpload;

export interface FileUploadProps {
    label: string;
    onChange: (url: string) => void;
    isRequired?: boolean;
}
