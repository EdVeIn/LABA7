import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/authSlice';
import feedbackReducer from '../features/feedbackSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    feedback: feedbackReducer,
  },
});