import React from 'react';
import './TaskItem.css';

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <span className="task-text">{task.text}</span>
      <div className="task-buttons">
        <button onClick={() => onToggle(task.id)} className="toggle-btn">
          {task.completed ? '↩️' : '✅'}
        </button>
        <button onClick={() => onDelete(task.id)} className="delete-btn">
          🗑️
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
