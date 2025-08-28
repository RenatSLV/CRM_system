import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import Logout from './registerSlice';

export const LogoutUser = createAsyncThunk(
    'auth/LogoutUser',
    async (_, { dispatch }) => {
        const refresh = localStorage.getItem('refresh');
        if (refresh) {
            try {
                await axios.post('http://127.0.0.1:8000/api/users/token/blacklist/', { refresh });
            } catch (e) {
                console.log('Ошибка при blacklisting токен: ', e);
            }
        }

        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        localStorage.removeItem('user');

        dispatch(Logout());
    }
);