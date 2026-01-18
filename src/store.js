import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './tasksSlice';

// Create and configure Redux store
export const store = configureStore({
  reducer: {
    tasks: tasksReducer, // Register tasks slice
  },
});