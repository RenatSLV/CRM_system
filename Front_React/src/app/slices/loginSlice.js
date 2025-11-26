import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { jwtDecode } from "jwt-decode";


// Асинхронный thunk для логина
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/users/login/', { email, password });
      
      // сохраняем токены в localStorage
      localStorage.setItem('access', response.data.access);
      localStorage.setItem('refresh', response.data.refresh);

      // возвращаем данные для fulfilled
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Incorrect password or email!!');
    }
  }
);

const initialState = {
  loading: false,
  error: null,
  success: false,
  user: null, // объект пользователя после логина
};

const loginSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      state.user = null;
      state.success = false;
      localStorage.removeItem('access');
      localStorage.removeItem('refresh');
      localStorage.removeItem('user');
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.error = null;

        // Декодируем access токен, чтобы получить пользователя
        
        const decoded = jwtDecode(action.payload.access);

        state.user = {
          email: decoded.email,
          full_name: decoded.full_name,
          role: decoded.role,
          avatar: decoded.avatar || null,
          position: decoded.position || null,
        };

        // Сохраняем пользователя в localStorage
        localStorage.setItem('user', JSON.stringify(state.user));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload?.detail || action.payload || 'Incorrect password or email!!';
      });
  },
});

export const { clearError, logout } = loginSlice.actions;
export default loginSlice.reducer;
