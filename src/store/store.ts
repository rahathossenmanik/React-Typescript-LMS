import {configureStore} from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import layoutReducer from './slices/layoutSlice';
import courseReducer from './slices/courseSlice';
import errorReducer from './slices/errorSlice';

export const store = configureStore({
    reducer: {auth: authReducer, layout: layoutReducer, course: courseReducer, error: errorReducer}
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
