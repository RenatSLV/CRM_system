import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice.js';
import resetPasswordReducer from './slices/resetPasswordSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    resetPassword: resetPasswordReducer
  },
});