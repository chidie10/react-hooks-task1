import React from 'react';
import TaskForm from  './Component/TaskForm';
import useTasks from './Hooks/useTasks';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import './App.css';

function TaskList() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const { theme, toggleTheme, themeStyles } = useTheme();

  return (
    <div
      className="app"
      style={{
        ...themeStyles[theme],
        minHeight: '100vh',
        padding: '2rem',
      }}
    > 
      <h1>📝 React Task Manager</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>

      <TaskForm onAddTask={addTask} />

      <ul className="task-list">
        {tasks.map((task, index) => (
          <li key={index}>
            <h3 style={{ textDecoration: task.done ? 'line-through' : 'none' }}>
              {task.title}
            </h3>
            <p>{task.description}</p>
            <small>Priority: {task.priority}</small>
            <div>
              <button onClick={() => toggleTask(index)}>
                {task.done ? 'Undo' : 'Done'}
              </button>
              <button onClick={() => deleteTask(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <TaskList />
    </ThemeProvider>
  );
}

export default App;