import { clearTokens, fakeLogin } from '../../utils/fakeAuth';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const { accessToken, refreshToken } = await fakeLogin(
        credentials.username,
        credentials.password,
      );
      return { accessToken, refreshToken };
    } catch (err) {
      return rejectWithValue(err.message || 'Login failed');
    }
  },
);

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  await clearTokens();
});

export const loadTokensFromStorage = createAsyncThunk(
  'auth/loadFromStorage',
  async (_, { rejectWithValue }) => {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');
      const refreshToken = await AsyncStorage.getItem('refreshToken');
      if (accessToken) return { accessToken, refreshToken };
      return rejectWithValue('No tokens');
    } catch (err) {
      return rejectWithValue('Failed to load tokens');
    }
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: null,
    loading: false,
    error: null,
    isAuthenticated: false,
    isInitializing: true,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loginUser.pending, state => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.accessToken;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loadTokensFromStorage.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.accessToken;
        state.isAuthenticated = true;
        state.isInitializing = false;
      })
      .addCase(loadTokensFromStorage.pending, state => {
        state.loading = true;
      })
      .addCase(loadTokensFromStorage.rejected, state => {
        state.loading = false;
        state.isAuthenticated = false;
        state.isInitializing = false;
      })
      .addCase(logoutUser.fulfilled, state => {
        state.token = null;
        state.isAuthenticated = false;
      });
  },
});

export default authSlice.reducer;
