import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  getFeedbackRequest,
  createFeedbackRequest,
  deleteFeedbackRequest,
} from '../api/api';

export const loadFeedbackThunk = createAsyncThunk(
  'feedback/load',
  async () => {
    const list = await getFeedbackRequest();
    return list;
  }
);

export const addFeedbackThunk = createAsyncThunk(
  'feedback/add',
  async (data) => {
    const fb = await createFeedbackRequest(data);
    return fb;
  }
);

export const deleteFeedbackThunk = createAsyncThunk(
  'feedback/delete',
  async (id) => {
    const fb = await deleteFeedbackRequest(id);
    return fb;
  }
);

const feedbackSlice = createSlice({
  name: 'feedback',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadFeedbackThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadFeedbackThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(loadFeedbackThunk.rejected, (state) => {
        state.loading = false;
        state.error = 'Ошибка загрузки отзывов';
      })
      .addCase(addFeedbackThunk.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })
      .addCase(deleteFeedbackThunk.fulfilled, (state, action) => {
        state.list = state.list.filter((f) => f.id !== action.payload.id);
      });
  },
});

export default feedbackSlice.reducer;