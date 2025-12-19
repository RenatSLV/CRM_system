import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api.js";

// Получение всех сделок
export const fetchDeals = createAsyncThunk(
  "deals/fetchDeals",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/deals/");
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

// Получение сделки по ID
export const fetchDealById = createAsyncThunk(
  "deals/fetchDealById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/deals/${id}/get_by_id/`);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

// Создание сделки
export const addDeal = createAsyncThunk(
  "deals/addDeal",
  async (dealData, { rejectWithValue }) => {
    try {
      const response = await api.post("/deals/", dealData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

// Обновление сделки
export const updateDeal = createAsyncThunk(
  "deals/updateDeal",
  async ({ id, dealData }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/deals/${id}/`, dealData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

// Удаление сделки
export const deleteDeal = createAsyncThunk(
  "deals/deleteDeal",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/deals/${id}/`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

const dealSlice = createSlice({
  name: "deals",
  initialState: {
    deals: [],
    deal: null, // для сделки по ID
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchDeals
      .addCase(fetchDeals.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchDeals.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.deals = action.payload;
      })
      .addCase(fetchDeals.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // fetchDealById
      .addCase(fetchDealById.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchDealById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.deal = action.payload;
      })
      .addCase(fetchDealById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // addDeal
      .addCase(addDeal.fulfilled, (state, action) => {
        state.deals.push(action.payload);
      })

      // updateDeal
      .addCase(updateDeal.fulfilled, (state, action) => {
        const index = state.deals.findIndex((d) => d.id === action.payload.id);
        if (index !== -1) state.deals[index] = action.payload;
        if (state.deal?.id === action.payload.id) state.deal = action.payload;
      })

      // deleteDeal
      .addCase(deleteDeal.fulfilled, (state, action) => {
        state.deals = state.deals.filter((d) => d.id !== action.payload);
        if (state.deal?.id === action.payload) state.deal = null;
      });
  },
});

export default dealSlice.reducer;
