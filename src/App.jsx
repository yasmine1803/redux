import React from 'react';
import AddTask from './AddTask';
import ListTask from './ListTask';

const App = () => {
  return (
    <div style={{ 
      maxWidth: '800px', 
      margin: '0 auto', 
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Todo App with Redux Toolkit</h1>
      
      {/* AddTask component for creating new tasks */}
      <AddTask />
      
      {/* ListTask component for displaying and filtering tasks */}
      <ListTask />
      
      {/* Information section */}
      <div style={{ 
        marginTop: '40px', 
        padding: '15px', 
        backgroundColor: '#f5f5f5',
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <h3>App Features:</h3>
        <ul>
          <li>✓ Add new tasks</li>
          <li>✓ Toggle task completion status</li>
          <li>✓ Edit task descriptions</li>
          <li>✓ Filter tasks: All / Done / Not Done</li>
          <li>✓ State managed globally with Redux</li>
        </ul>
      </div>
    </div>
  );
};

export default App;