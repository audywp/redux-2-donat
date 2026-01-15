import { combineReducers } from '@reduxjs/toolkit';
import { authReducer } from '../features/auth/authSlice';
import { globalConfigReducer } from '../config/globalConfigSlice';

export const allReducers = combineReducers({
  auth: authReducer,
  config: globalConfigReducer,
});
