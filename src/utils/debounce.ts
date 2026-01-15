// Callback function type for allowing to receive any type and any number of arguments
type GenericCallback<T extends any[]> = (...args: T) => void;

export const debounce = <T extends any[]>(callback: GenericCallback<T>, delayInMS: number) => {
    // Varible to keep track of timeout events
    let timeoutId: NodeJS.Timeout;

    // Closure function that check for previous timeout event to clear and callback again
    return (...args: T) => {
        // Reset timeout event if there is any previous event
        clearTimeout(timeoutId);

        // Set timeout event to be excuted after given time
        timeoutId = setTimeout(() => {
            callback(...args);
        }, delayInMS);
    };
};
