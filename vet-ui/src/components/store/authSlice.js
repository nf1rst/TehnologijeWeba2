import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loginHttp } from '../../services/LoginService';

function loadSavedAuth() {
  try {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
}

export const login = createAsyncThunk('login', async (credentials, { rejectWithValue }) => {
  try {
    return await loginHttp.login(credentials);
  } catch (err) {
    console.error(err);
    return rejectWithValue(err.response?.data?.message || 'Login not successful, please try again later');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { ...loadSavedAuth(), status: 'idle', error: null },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export const selectUser = (state) => state.auth.user;
export default authSlice.reducer;