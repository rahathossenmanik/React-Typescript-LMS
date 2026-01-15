import {createSlice} from '@reduxjs/toolkit';
import {IError} from '../../interfaces/IError';

export interface ErrorState {
    isAuthenticationError: boolean;
    isServerError: boolean;
    errorCode?: number;
    errorText?: string;
    errorMessage?: string;
    errorResponse?: IError;
}

const initialState: ErrorState = {
    isAuthenticationError: false,
    isServerError: false,
    errorResponse: {} as IError
};

export const errorSlice = createSlice({
    name: 'error',
    initialState,
    reducers: {
        triggerAuthenticationError: state => {
            state.isAuthenticationError = true;
        },
        triggerServerError: state => {
            state.isServerError = true;
        },
        triggerErrorByCode: (state, action) => {
            if (action.payload === 401) state.isAuthenticationError = true;
            if (action.payload === 500) state.isServerError = true;
        },
        resetErrorState: state => {
            state.isAuthenticationError = false;
            state.isServerError = false;
            state.errorResponse = {} as IError;
        }
    }
});

// Action creators are generated for each case reducer function
export const {triggerAuthenticationError, triggerServerError, triggerErrorByCode, resetErrorState} = errorSlice.actions;

const errorReducer = errorSlice.reducer;
export default errorReducer;
