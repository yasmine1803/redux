import { createSlice } from '@reduxjs/toolkit';

// Initial state containing an array of tasks
const initialState = {
  tasks: [
    { id: 1, description: 'Learn React', isDone: true },
    { id: 2, description: 'Master Redux Toolkit', isDone: false },
    { id: 3, description: 'Build a Todo App', isDone: false },
  ],
};

// Create tasks slice with reducers
const tasksSlice = createSlice({
  name: 'tasks', // Slice name
  initialState,
  reducers: {
    // Reducer to add a new task
    addTask: (state, action) => {
      const newTask = {
        id: Date.now(), // Generate unique ID using timestamp
        description: action.payload, // Task description from payload
        isDone: false, // New tasks are not done by default
      };
      state.tasks.push(newTask); // Add new task to tasks array
    },

    // Reducer to toggle task completion status
    toggleTask: (state, action) => {
      const task = state.tasks.find((task) => task.id === action.payload);
      if (task) {
        task.isDone = !task.isDone; // Flip isDone value
      }
    },

    // Reducer to edit task description
    editTask: (state, action) => {
      const { id, newDescription } = action.payload;
      const task = state.tasks.find((task) => task.id === id);
      if (task && newDescription.trim() !== '') {
        task.description = newDescription; // Update description
      }
    },
  },
});

// Export actions for components to use
export const { addTask, toggleTask, editTask } = tasksSlice.actions;

// Export reducer for store configuration
export default tasksSlice.reducer;