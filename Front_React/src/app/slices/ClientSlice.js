import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from '../api.js';


// Get all client
export const fetchClients = createAsyncThunk(
    'clients/fetchClients',
    async (search = "", { rejectWithValue }) => {
        try {
            const response = await api.get("/clients/", {
                params: { search }
            });
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// Get client by ID
export const fetchClientById = createAsyncThunk(
    'clients/fetchClientById',
    async (id, { rejectWithValue }) => {
        try {
            const response = await api.get(`/clients/${id}/`);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// Add new client
export const addClient = createAsyncThunk(
    'clients/addClient',
    async (clientData, { rejectWithValue }) => {
        try {
            const response = await api.post('/clients/', clientData);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response.data);
        }
    }
)

// Update client
export const updateClient = createAsyncThunk(
    'clients/updateClient',
    async ({ id, clientData }, { rejectWithValue }) => {
        try {
            const response = await api.put(`/clients/${id}/`, clientData);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response.data);
        }
    }
);

// Delete Client
export const deleteClient = createAsyncThunk(
    'clients/deleteClient',
    async ( id, { rejectWithValue }) => {
        try {
            await api.delete(`/clients/${id}/`);
            return id;
        } catch (err) {
            return rejectWithValue(err.response.data);
        }
    }
);

const ClientSlice = createSlice({
    name: "clients",
    initialState: {
        clients: [],
        status: 'idle',
        error: null,
        selectedClient: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // fetchClients
            .addCase(fetchClients.pending, (state)  => {
                state.status = 'loading';
            })
            .addCase(fetchClients.fulfilled, (state, action)  => {
                state.status = 'succeeded';
                state.clients = action.payload;
            })
            .addCase(fetchClients.rejected, (state, action)  => {
                state.status = 'failed';
                state.error  = action.payload;
            })

            // addClient
            .addCase(addClient.fulfilled, (state, action) => {
                state.clients.push(action.payload);
            })
            // updateClient
            .addCase(updateClient.fulfilled, (state, action) => {
                const index = state.clients.findIndex(c => c.id === action.payload.id);
                if (index !== -1) state.clients[index] = action.payload;
            })
            // deleteClient
            .addCase(deleteClient.fulfilled, (state, action) => {
                state.clients = state.clients.filter(c => c.id !== action.payload);
            })
            // fetchClientById
            .addCase(fetchClientById.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchClientById.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.selectedClient = action.payload;
            })
            .addCase(fetchClientById.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
    },
});

export default ClientSlice.reducer;
