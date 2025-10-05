// client/src/store/store.js
import { configureStore } from '@reduxjs/toolkit';
import auth from './authSlice';
import contacts from './contactsSlice';
import groups from './groupsSlice';

export default configureStore({ reducer: { auth, contacts, groups } });
