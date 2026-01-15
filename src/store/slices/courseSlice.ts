import {createSlice} from '@reduxjs/toolkit';
import {To} from 'react-router-dom';

export interface CourseState {
    isQuizRunning: boolean;
    toSubmitAndQuit: boolean;
    nextPathAfterSubmit: To;
}

const initialState: CourseState = {
    isQuizRunning: false,
    toSubmitAndQuit: false,
    nextPathAfterSubmit: ''
};

export const courseSlice = createSlice({
    name: 'course',
    initialState,
    reducers: {
        startQuizTracking: state => {
            state.isQuizRunning = true;
        },
        finishQuizTracking: state => {
            state.isQuizRunning = false;
        },
        permitToSubmitAndQuit: (state, action) => {
            state.toSubmitAndQuit = true;
            state.nextPathAfterSubmit = action.payload;
        },
        resetToSubmitAndQuit: state => {
            state.toSubmitAndQuit = false;
            state.nextPathAfterSubmit = '';
        }
    }
});

// Action creators are generated for each case reducer function
export const {startQuizTracking, finishQuizTracking, permitToSubmitAndQuit, resetToSubmitAndQuit} = courseSlice.actions;

const courseReducer = courseSlice.reducer;
export default courseReducer;
