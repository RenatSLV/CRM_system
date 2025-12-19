import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api.js";

// Получение всех заметок
export const fetchNotes = createAsyncThunk(
  "notes/fetchNotes",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/notes/");
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

// Получение заметки по ID
export const fetchNoteById = createAsyncThunk(
  "notes/fetchNoteById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/notes/${id}/get_by_id/`);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

// Создание заметки
export const addNote = createAsyncThunk(
  "notes/addNote",
  async (noteData, { rejectWithValue }) => {
    try {
      const response = await api.post("/notes/", noteData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

// Обновление заметки
export const updateNote = createAsyncThunk(
  "notes/updateNote",
  async ({ id, noteData }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/notes/${id}/`, noteData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

// Удаление заметки
export const deleteNote = createAsyncThunk(
  "notes/deleteNote",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/notes/${id}/`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

const noteSlice = createSlice({
  name: "notes",
  initialState: {
    notes: [],   // список заметок
    note: null,  // заметка по ID
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchNotes
      .addCase(fetchNotes.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.notes = action.payload;
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // fetchNoteById
      .addCase(fetchNoteById.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchNoteById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.note = action.payload;
      })
      .addCase(fetchNoteById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // addNote
      .addCase(addNote.fulfilled, (state, action) => {
        state.notes.push(action.payload);
      })

      // updateNote
      .addCase(updateNote.fulfilled, (state, action) => {
        const index = state.notes.findIndex((n) => n.id === action.payload.id);
        if (index !== -1) state.notes[index] = action.payload;

        if (state.note?.id === action.payload.id) {
          state.note = action.payload;
        }
      })

      // deleteNote
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.notes = state.notes.filter((n) => n.id !== action.payload);

        if (state.note?.id === action.payload) {
          state.note = null;
        }
      });
  },
});

export default noteSlice.reducer;
