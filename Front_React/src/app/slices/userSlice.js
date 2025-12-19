import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api.js";

// ========================
// Получение данных пользователя
// ========================
export const fetchUser = createAsyncThunk(
  'user/fetchUser',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('user/me/');
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Ошибка при получении пользователя');
    }
  }
);


// ========================
// Обновление профиля пользователя
// formData — объект FormData с полями full_name, phone_number, position, avatar
// ========================
export const updateUser = createAsyncThunk(
  'user/updateUser',
  async (formData, { rejectWithValue }) => {
    try {
      const res = await api.patch('user/me/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Ошибка при обновлении пользователя');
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
    // Локальное обновление аватара без запроса на сервер
    setAvatar: (state, action) => {
      if (state.data) {
        state.data.avatar = action.payload;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // fetchUser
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
      })

      // updateUser
      .addCase(updateUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  }
});

export const { setAvatar } = userSlice.actions;
export default userSlice.reducer;
