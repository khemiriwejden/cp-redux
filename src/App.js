import React from 'react';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Redux ToDo Application</h1>
        <p>Manage your tasks efficiently with Redux</p>
      </header>
      
      <main className="app-main">
        <div className="app-content">
          <AddTask />
          <ListTask />
        </div>
      </main>
    </div>
  );
}

export default App;
