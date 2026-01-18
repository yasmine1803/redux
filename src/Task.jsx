import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from './tasksSlice';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false); // State to track edit mode
  const [editedDescription, setEditedDescription] = useState(task.description);
  const dispatch = useDispatch();

  // Handle toggling task completion status
  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  // Handle saving edited task
  const handleSaveEdit = () => {
    if (editedDescription.trim() !== '') {
      dispatch(editTask({ id: task.id, newDescription: editedDescription }));
      setIsEditing(false); // Exit edit mode
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px',
        margin: '5px 0',
        backgroundColor: task.isDone ? '#e8f5e9' : '#fff3e0',
        border: '1px solid #ddd',
        borderRadius: '4px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Checkbox to toggle task status */}
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={handleToggle}
          style={{ cursor: 'pointer' }}
        />
        
        {/* Conditional rendering: Edit mode or Display mode */}
        {isEditing ? (
          <input
            type="text"
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            style={{ padding: '4px', width: '300px' }}
          />
        ) : (
          <span
            style={{
              textDecoration: task.isDone ? 'line-through' : 'none',
              color: task.isDone ? '#666' : '#000',
              fontSize: '16px',
            }}
          >
            {task.description}
          </span>
        )}
        
        {/* Task status indicator */}
        <span
          style={{
            backgroundColor: task.isDone ? '#4CAF50' : '#ff9800',
            color: 'white',
            padding: '2px 8px',
            borderRadius: '12px',
            fontSize: '12px',
          }}
        >
          {task.isDone ? 'Done' : 'Not Done'}
        </span>
      </div>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        {/* Conditional button: Save or Edit */}
        {isEditing ? (
          <button
            onClick={handleSaveEdit}
            style={{
              padding: '4px 8px',
              backgroundColor: '#2196F3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            style={{
              padding: '4px 8px',
              backgroundColor: '#FFC107',
              color: 'black',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
};

export default Task;