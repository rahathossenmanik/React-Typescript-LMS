import React, {createContext, useContext, useState, ReactNode} from 'react';
import ToasterNotice, {ToasterNoticeProps} from '../components/helper/ToasterNotice';

interface ToasterContextType {
    showToaster: (type: ToasterNoticeProps['type'], message: ToasterNoticeProps['message']) => void;
}

const ToasterContext = createContext<ToasterContextType | undefined>(undefined);

// Toaster Provider Component
export const ToasterProvider: React.FC<{children: ReactNode}> = ({children}) => {
    const [isShowNotice, setIsShowNotice] = useState<ToasterNoticeProps['show']>(false);
    const [toasterType, setToasterType] = useState<ToasterNoticeProps['type']>('success');
    const [toasterMessage, setToasterMessage] = useState<ToasterNoticeProps['message']>('');

    const showToaster = (type: ToasterNoticeProps['type'], message: ToasterNoticeProps['message']) => {
        setToasterType(type);
        setToasterMessage(message);
        setIsShowNotice(true);
    };

    const onCloseToaster = () => {
        setIsShowNotice(false);
    };

    return (
        <ToasterContext.Provider value={{showToaster}}>
            {children}
            <ToasterNotice show={isShowNotice} onClose={onCloseToaster} type={toasterType} message={toasterMessage} />
        </ToasterContext.Provider>
    );
};

// Custom hook for using the toaster context
export const useToaster = () => {
    const context = useContext(ToasterContext);
    if (!context) {
        throw new Error('useToaster must be used within a ToasterProvider');
    }
    return context;
};
