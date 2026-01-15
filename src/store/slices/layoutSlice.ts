import {createSlice} from '@reduxjs/toolkit';

export interface LayoutState {
    hasMainSidebar: boolean;
    hasFooter: boolean;
    isCourseLayout: boolean;
}

const initialState: LayoutState = {
    hasMainSidebar: true,
    hasFooter: true,
    isCourseLayout: false
};

export const layoutSlice = createSlice({
    name: 'layout',
    initialState,
    reducers: {
        enterCourseLayout: state => {
            state.hasMainSidebar = false;
            state.hasFooter = false;
            state.isCourseLayout = true;
        },
        exitCourseLayout: state => {
            state.hasMainSidebar = true;
            state.hasFooter = true;
            state.isCourseLayout = false;
        }
    }
});

// Action creators are generated for each case reducer function
export const {enterCourseLayout, exitCourseLayout} = layoutSlice.actions;

const layoutReducer = layoutSlice.reducer;
export default layoutReducer;
