export const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onloadend = () => {
            if (reader.result) {
                resolve(reader.result.toString());
            } else {
                reject(new Error('File could not be read'));
            }
        };

        reader.onerror = () => {
            reject(new Error('Error occurred while reading file'));
        };

        reader.readAsDataURL(file);
    });
};
