import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice.js';
import speciesReducer from "./speciesSlice.js"
import patientReducer from "./patientSlice.js"
import ownerReducer from "./ownerSlice.js"
import appointmentReducer from "./appointmentSlice.js"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    species: speciesReducer,
    patients: patientReducer,
    owners: ownerReducer,
    appointments: appointmentReducer
  },
});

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
