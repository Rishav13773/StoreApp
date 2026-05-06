import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import API from '../../utils/api';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get('/products');
      return res.data;
    } catch (err) {
      const message =
        err.response?.status === 401
          ? 'Unauthorized'
          : 'Failed to fetch products';
      return rejectWithValue(message);
    }
  },
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;
