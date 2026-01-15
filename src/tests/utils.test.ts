import {debounce} from '../utils/debounce';

// Tell Jest to mock all timeout functions
jest.useFakeTimers();

describe('Debounce Module', () => {
    let func: jest.Mock;
    let debouncedFunc: Function;

    beforeEach(() => {
        func = jest.fn();
        debouncedFunc = debounce(func, 1000);
    });

    const numberOfCall = 100;
    test(`Execute just once for ${numberOfCall} calls`, () => {
        for (let i = 0; i < numberOfCall; i++) {
            debouncedFunc();
        }

        // Fast-forward time
        jest.runAllTimers();

        expect(func).toHaveBeenCalledTimes(1);
    });
});
