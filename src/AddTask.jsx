import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from './tasksSlice';

const AddTask = () => {
  const [taskDescription, setTaskDescription] = useState(''); // State for input value
  const dispatch = useDispatch(); // Hook to dispatch Redux actions

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Prevent empty submissions
    if (taskDescription.trim() === '') {
      alert('Task description cannot be empty!');
      return;
    }
    
    // Dispatch addTask action with description as payload
    dispatch(addTask(taskDescription));
    setTaskDescription(''); // Clear input field
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <h2>Add New Task</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={taskDescription}
          onChange={(e) => setTaskDescription(e.target.value)}
          placeholder="Enter task description"
          style={{
            padding: '8px',
            marginRight: '10px',
            width: '300px',
            fontSize: '16px',
          }}
        />
        <button
          type="submit"
          style={{
            padding: '8px 16px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;