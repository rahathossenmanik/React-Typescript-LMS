import {createSlice} from '@reduxjs/toolkit';
import {IUser} from '../../interfaces/IUser';

export interface AuthState {
    isAuthenticated: boolean;
    user: IUser;
}

const initialState: AuthState = {
    isAuthenticated: false,
    user: {} as IUser
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: state => {
            state.isAuthenticated = true;
        },
        logout: state => {
            state.isAuthenticated = false;
        },
        saveUser: (state, action) => {
            state.user = action.payload;
        }
    }
});

// Action creators are generated for each case reducer function
export const {login, logout, saveUser} = authSlice.actions;

const authReducer = authSlice.reducer;
export default authReducer;
