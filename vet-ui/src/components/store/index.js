import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // patients: patientsReducer,   <- later slices go here
  },
});

// Runs after every state change: keep the saved login in sync, in one place
store.subscribe(() => {
  const { token, user } = store.getState().auth;
  if (token) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  } else {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
});