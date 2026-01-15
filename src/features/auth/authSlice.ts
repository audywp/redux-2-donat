import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { IAuthState } from './type';

const initialState: IAuthState = {
  isLoggedIn: false,
  accessToken: '',
};

const authSLice = createSlice({
  name: 'auth/slice',
  initialState,
  reducers: {
    onSuccessLogin: (state, action: PayloadAction<string>) => {
      state.isLoggedIn = true;
      state.accessToken = action.payload;
    },
    onLogOut: (state) => {
      state.isLoggedIn = false;
      state.accessToken = '';
    },
  },
});

export const { onSuccessLogin, onLogOut } = authSLice.actions;

export const authReducer = authSLice.reducer;
