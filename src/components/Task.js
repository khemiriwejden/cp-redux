import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, removeTask, editTask } from '../redux/actions';
import './Task.css';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.description);
  const dispatch = useDispatch();

  const handleEdit = () => {
    if (editValue.trim() !== '') {
      dispatch(editTask(task.id, editValue));
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditValue(task.description);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={`task-item ${task.isDone ? 'done' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => dispatch(toggleTask(task.id))}
          className="task-checkbox"
        />

        {isEditing ? (
          <div className="edit-container">
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyPress={handleKeyPress}
              className="edit-input"
              autoFocus
            />
            <button onClick={handleEdit} className="save-btn">
              Save
            </button>
            <button onClick={handleCancel} className="cancel-btn">
              Cancel
            </button>
          </div>
        ) : (
          <span className="task-description">{task.description}</span>
        )}
      </div>

      <div className="task-actions">
        {!isEditing && (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="edit-btn"
            >
              Edit
            </button>
            <button
              onClick={() => dispatch(removeTask(task.id))}
              className="delete-btn"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Task;
