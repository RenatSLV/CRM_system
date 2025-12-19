import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api.js";

export const fetchUserAll = createAsyncThunk(
  'users/fetchUserAll',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('user/all/');
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Ошибка при получении пользователей');
    }
  }
);

const userListSlice = createSlice({
  name: "users",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserAll.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUserAll.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchUserAll.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  }
});

export default userListSlice.reducer;