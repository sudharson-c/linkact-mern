// client/src/store/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
const API = import.meta.env.VITE_API;

export const login = createAsyncThunk('auth/login', async (payload) => {
    const { data } = await axios.post(`${API}/auth/login`, payload);
    return data;
});
export const register = createAsyncThunk('auth/register', async (payload) => {
    const { data } = await axios.post(`${API}/auth/register`, payload);
    return data;
});

const slice = createSlice({
    name: 'auth',
    initialState: { user: null, accessToken: null },
    reducers: { logout: (s) => { s.user = null; s.accessToken = null; } },
    extraReducers: (b) => {
        b.addCase(login.fulfilled, (s, a) => { s.user = a.payload.user; s.accessToken = a.payload.accessToken; });
        b.addCase(register.fulfilled, (s, a) => { s.user = a.payload.user; s.accessToken = a.payload.accessToken; });
    }
});

export const { logout } = slice.actions;
export default slice.reducer;
