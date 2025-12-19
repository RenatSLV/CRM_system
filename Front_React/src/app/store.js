import { configureStore } from '@reduxjs/toolkit';
import resetPasswordReducer from './slices/resetPasswordSlice';
import loginReducer from './slices/loginSlice';
import registerReduce from './slices/registerSlice';
import userReducer from './slices/userSlice';
import ClientReducer from './slices/ClientSlice';
import TaskReducer from './slices/TaskSlice';
import DealReducer from './slices/DealSlice';
import NoteReducer from './slices/NoteSlice';
import userListReducer from './slices/UserListSlice';

export const store = configureStore({
  reducer: {
    auth: loginReducer,
    authReg: registerReduce,
    resetPassword: resetPasswordReducer,
    user: userReducer,
    clients: ClientReducer,
    tasks: TaskReducer,
    deals: DealReducer,
    notes: NoteReducer,
    users: userListReducer,
  },
});