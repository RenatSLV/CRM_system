import { configureStore } from '@reduxjs/toolkit';
import resetPasswordReducer from './slices/resetPasswordSlice';
import loginReducer from './slices/loginSlice';
import registerReduce from './slices/registerSlice';
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    auth: loginReducer,
    authReg: registerReduce,
    resetPassword: resetPasswordReducer,
    user: userReducer,
  },
});