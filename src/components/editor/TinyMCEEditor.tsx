import {useRef, useState} from 'react';
import {Editor, IAllProps} from '@tinymce/tinymce-react';
import {Events, Editor as TinyMCEEditorType} from 'tinymce';
import {Field} from '../../hooks/useForm';
import LoadingPage from '../data/LoadingPage';
import {EventHandler} from '@tinymce/tinymce-react/lib/cjs/main/ts/Events';

const TinyMCEEditor = (props: TinyMCEEditorProps) => {
    const {
        name,
        initialValue = '',
        onChange,
        height = 500,
        width = '100%',
        className = '',
        toolbar = defaultToolbar
    } = props;
    const editorRef = useRef<TinyMCEEditorType | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [value, setValue] = useState<string>(initialValue);

    const onInit: EEventHandler<'init'> = (_, editor) => {
        setIsLoading(false);
        return (editorRef.current = editor);
    };

    const onContentChange = () => {
        if (editorRef.current) {
            const value = editorRef.current.getContent();
            setValue(value);
            onChange(name, {value, isInvalid: false});
        }
    };

    return (
        <div className={className}>
            {isLoading && <LoadingPage />}
            <Editor
                apiKey='7ty4c7hsokkomwj52qjizlc7hsk9biyc86n5rk9u1ihpwgfh'
                onInit={onInit}
                value={value}
                onEditorChange={onContentChange}
                init={{
                    height,
                    width,
                    menubar: false,
                    plugins,
                    toolbar
                }}
            />
        </div>
    );
};

export default TinyMCEEditor;

export interface TinyMCEEditorProps extends Omit<IAllProps, 'onChange'> {
    name: string;
    initialValue?: string;
    onChange: (name: string, field: Field) => void;
    height?: string | number;
    width?: string | number;
    className?: string;
    toolbar?: boolean | string | string[] | Array<ToolbarGroup>;
}

interface ToolbarGroup {
    name?: string;
    items: string[];
}

type EEventHandler<K extends keyof Events.EditorEventMap> = EventHandler<Events.EditorEventMap[K]>;

const defaultToolbar =
    'undo redo | blocks | bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | image | removeformat | help';

const plugins = [
    'advlist',
    'autolink',
    'lists',
    'link',
    'image',
    'charmap',
    'preview',
    'anchor',
    'searchreplace',
    'visualblocks',
    'code',
    'fullscreen',
    'insertdatetime',
    'media',
    'table',
    'code',
    'help',
    'wordcount'
];