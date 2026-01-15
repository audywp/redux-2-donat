import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { IGlobalConfig, TLanguage, TTheme } from './type';

const initialState: IGlobalConfig = {
  language: 'ID',
  theme: 'light',
};

const globalConfigSLice = createSlice({
  name: 'global/config',
  initialState,
  reducers: {
    changeTheme: (state, action: PayloadAction<TTheme>) => {
      state.theme = action.payload;
    },
    changeLanguage: (state, action: PayloadAction<TLanguage>) => {
      state.language = action.payload;
    },
  },
});

export const { changeLanguage, changeTheme } = globalConfigSLice.actions;
export const globalConfigReducer = globalConfigSLice.reducer;
