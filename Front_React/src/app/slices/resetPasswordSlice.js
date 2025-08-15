import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { act } from 'react';


// 1. Запрос к Django для отправки кода на email
export const requestReset = createAsyncThunk(
  'resetPassword/requestReset',
  async (email, { rejectWithValue }) => {
    console.log("Отправляем на сервер:", email); // Проверка
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/users/password-request-reset/', { email });
      console.log("Ответ от сервера:", response.data); // Проверка
      return response.data;
    } catch (err) {
      console.error("Ошибка при запросе:", err.response?.data || err.message);
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// 2. Проверка кода
export const verifyCode = createAsyncThunk(
  'resetPassword/verifyCode',
  async ({ email, code }, { rejectWithValue }) => {
    try {
      const res = await axios.post('http://localhost:8000/api/users/verify-code/', { email, code });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Ошибка проверки кода');
    }
  }
);

// 3. Изменение пароля
export const changePassword  = createAsyncThunk(
    'reserPassword/chagePassword',
    async ({ email, code, new_password }, { rejectWithValue }) => {
        try {
            const res = await axios.post('http://localhost:8000/api/users/reset-password/', { email, code, new_password });
            return res.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || 'Ошибка изменения пароля');
        }
    }
);

const resetPasswordSlice = createSlice({
    name: 'resetPassword',
    initialState: {
        loading: false,
        error: null, 
        requestSuccess: null, // только для отправки кода
        verifySuccess: null,  // только для проверки кода
        changeSuccess: null,  // только для смены пароля
        step: 1, // 1 - ввод email, 2 - ввод кода, 3 - новый пароль
        email: ''
    },
    reducers: {
        setStep: (state, action) => {
            state.step = action.payload;
        },
        setEmail: (state, action) => {
            state.email = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
             // Запрос кода
            .addCase(requestReset.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(requestReset.fulfilled, (state, action) => {
                state.loading = false;
                state.requestSuccess  = action.payload.message;
                state.step = 2;
            })
            .addCase(requestReset.rejected, (state, action) => {
                state.loading = false;
                state.error = typeof action.payload === 'string'
                    ? action.payload
                    : action.payload?.error || 'Unknow error';
            })

            // Проверка кода
            .addCase(verifyCode.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(verifyCode.fulfilled, (state, action) => {
                state.loading = false;
                state.verifySuccess = action.payload.message;
                state.step = 3;
            })
            .addCase(verifyCode.rejected, (state, action) => {
                state.loading = false;
                state.error = typeof action.payload === 'string'
                    ? action.payload
                    : action.payload?.error || 'Unknow error';
            })

            // Изменение пароля
            .addCase(changePassword.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(changePassword.fulfilled, (state, action) => {
                state.loading = false;
                state.changeSuccess = action.payload.message;
                state.step = 1;
                state.email = '';
            })
            .addCase(changePassword.rejected, (state, action) => {
                state.loading = false;
                state.error = typeof action.payload === 'string'
                    ? action.payload
                    : action.payload?.error || 'Unknow error'
            });
    }
})

export const { setStep, setEmail } = resetPasswordSlice.actions;
export default resetPasswordSlice.reducer;