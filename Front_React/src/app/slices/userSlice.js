import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchUser = createAsyncThunk(
  'user/fetchUser',
  async (_, { rejectWithValue }) => {
    try {
      // Берём токен из localStorage напрямую
      const token = localStorage.getItem('access');
      if (!token) {
        return rejectWithValue('Нет access токена');
      }

      const res = await axios.get('http://127.0.0.1:8000/api/user/me/', {
        headers: { Authorization: `Bearer ${token}` }
      });

      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Ошибка при получении пользователя');
    }
  }
);


const userSlice = createSlice({
  name: 'user',
  initialState: {
    data: null,
    status: 'idle', // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {
    setAvatar: (state, action) => {
      if (state.data) {
        state.data.avatar = action.payload; // обновление аватара локально
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  }
});

export const { setAvatar } = userSlice.actions;
export default userSlice.reducer;