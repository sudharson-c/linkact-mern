// client/src/store/groupsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import authHeader from '../util/authHeader';
const API = import.meta.env.VITE_API;

export const fetchGroups = createAsyncThunk('groups/fetch', async (_, { getState }) => {
    const { data } = await axios.get(`${API}/wa-groups`, { headers: authHeader(getState) });
    return data;
});
export const addGroup = createAsyncThunk('groups/add', async (payload, { getState }) => {
    const { data } = await axios.post(`${API}/wa-groups`, payload, { headers: authHeader(getState) });
    return data;
});
export const updateGroup = createAsyncThunk('groups/update', async ({ id, changes }, { getState }) => {
    const { data } = await axios.put(`${API}/wa-groups/${id}`, changes, { headers: authHeader(getState) });
    return data;
});

const slice = createSlice({
    name: 'groups',
    initialState: { items: [] },
    reducers: {},
    extraReducers: (b) => {
        b.addCase(fetchGroups.fulfilled, (s, a) => { s.items = a.payload; });
        b.addCase(addGroup.fulfilled, (s, a) => { s.items.unshift(a.payload); });
        b.addCase(updateGroup.fulfilled, (s, a) => {
            const i = s.items.findIndex(x => x._id === a.payload._id);
            if (i >= 0) s.items[i] = a.payload;
        });
    }
});
export default slice.reducer;
