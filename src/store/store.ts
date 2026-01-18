import { configureStore, EnhancedStore } from '@reduxjs/toolkit';
import authReducer, { AuthState } from './slices/authSlice';
import layoutReducer, { LayoutState } from './slices/layoutSlice';
import courseReducer, { CourseState } from './slices/courseSlice';
import errorReducer, { ErrorState } from './slices/errorSlice';

export const store: Store = configureStore({
    reducer: { auth: authReducer, layout: layoutReducer, course: courseReducer, error: errorReducer }
});

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

export type Store = EnhancedStore<{
    auth: AuthState;
    layout: LayoutState;
    course: CourseState;
    error: ErrorState;
}>