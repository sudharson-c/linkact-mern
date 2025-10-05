// client/src/store/contactsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import authHeader from '../util/authHeader';
const API = import.meta.env.VITE_API;

export const fetchContacts = createAsyncThunk('contacts/fetch', async (_, { getState }) => {
    const { data } = await axios.get(`${API}/contacts`, { headers: authHeader(getState) });
    return data;
});
export const addContact = createAsyncThunk('contacts/add', async (payload, { getState }) => {
    const { data } = await axios.post(`${API}/contacts`, payload, { headers: authHeader(getState) });
    return data;
});
export const updateContact = createAsyncThunk('contacts/update', async ({ id, changes }, { getState }) => {
    const { data } = await axios.put(`${API}/contacts/${id}`, changes, { headers: authHeader(getState) });
    return data;
});
export const removeContact = createAsyncThunk('contacts/remove', async (id, { getState }) => {
    await axios.delete(`${API}/contacts/${id}`, { headers: authHeader(getState) });
    return id;
});

const slice = createSlice({
    name: 'contacts',
    initialState: { items: [] },
    reducers: {},
    extraReducers: (b) => {
        b.addCase(fetchContacts.fulfilled, (s, a) => { s.items = a.payload; });
        b.addCase(addContact.fulfilled, (s, a) => { s.items.unshift(a.payload); });
        b.addCase(updateContact.fulfilled, (s, a) => {
            const i = s.items.findIndex(x => x._id === a.payload._id);
            if (i >= 0) s.items[i] = a.payload;
        });
        b.addCase(removeContact.fulfilled, (s, a) => { s.items = s.items.filter(x => x._id !== a.payload); });
    }
});
export default slice.reducer;
