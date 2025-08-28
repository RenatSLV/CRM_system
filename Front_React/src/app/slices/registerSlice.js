import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';


export const registerUser = createAsyncThunk(
    'auth/registerUser',
    async ({email, full_name, role, password}, {rejectWithValue}) => {
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/users/register/', {email, full_name, role, password});
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response.data || 'Error register');
        }
    }
);


const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        loading: false,
        error: null,
        success: false
    },
    reducers: {
        logout: (state) => {
                state.user = null;
                state.success = false;
                state.error = null;
                localStorage.removeItem('user');
                localStorage.removeItem('access');
                localStorage.removeItem('refresh');
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(registerUser.pending, (state) => {
            state.loading = true;
            state.error = null;
            state.success = false;
        })
        .addCase(registerUser.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload;
            state.success = true;
            state.error = null;
            localStorage.setItem('user', JSON.stringify(action.payload));
        })
        .addCase(registerUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload; // тут теперь сохраняем ошибку
            state.success = false;
        });
    }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;