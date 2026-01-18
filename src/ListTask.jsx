import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Task from './Task';

const ListTask = () => {
  const [filter, setFilter] = useState('all'); // State for filter type
  const tasks = useSelector((state) => state.tasks.tasks); // Get tasks from Redux store

  // Filter tasks based on selected filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') return task.isDone;
    if (filter === 'not-done') return !task.isDone;
    return true; // 'all' filter shows all tasks
  });

  return (
    <div>
      <h2>Task List</h2>
      
      {/* Filter buttons */}
      <div style={{ marginBottom: '20px' }}>
        <strong>Filter by: </strong>
        <button
          onClick={() => setFilter('all')}
          style={{
            padding: '6px 12px',
            margin: '0 5px',
            backgroundColor: filter === 'all' ? '#333' : '#ddd',
            color: filter === 'all' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          All ({tasks.length})
        </button>
        <button
          onClick={() => setFilter('done')}
          style={{
            padding: '6px 12px',
            margin: '0 5px',
            backgroundColor: filter === 'done' ? '#4CAF50' : '#ddd',
            color: filter === 'done' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Done ({tasks.filter(t => t.isDone).length})
        </button>
        <button
          onClick={() => setFilter('not-done')}
          style={{
            padding: '6px 12px',
            margin: '0 5px',
            backgroundColor: filter === 'not-done' ? '#ff9800' : '#ddd',
            color: filter === 'not-done' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Not Done ({tasks.filter(t => !t.isDone).length})
        </button>
      </div>
      
      {/* Display filtered tasks count */}
      <p>Showing {filteredTasks.length} task(s)</p>
      
      {/* List of tasks */}
      <div>
        {filteredTasks.length === 0 ? (
          <p>No tasks found for the selected filter.</p>
        ) : (
          filteredTasks.map((task) => (
            <Task key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  );
};

export default ListTask;