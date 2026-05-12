import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter, removeTask } from '../redux/actions';
import { getFilteredTasks } from '../redux/reducers';
import Task from './Task';
import './ListTask.css';

const ListTask = () => {
  const tasks = useSelector((state) => getFilteredTasks(state));
  const filter = useSelector((state) => state.filter);
  const dispatch = useDispatch();
  const allTasks = useSelector((state) => state.tasks);

  const handleFilterChange = (newFilter) => {
    dispatch(setFilter(newFilter));
  };

  const handleClearCompleted = () => {
    const completedTasks = allTasks.filter((task) => task.isDone);
    completedTasks.forEach((task) => dispatch(removeTask(task.id)));
  };

  return (
    <div className="list-task-container">
      <div className="filter-section">
        <h2>Filter Tasks</h2>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
            onClick={() => handleFilterChange('ALL')}
          >
            All Tasks
          </button>
          <button
            className={`filter-btn ${filter === 'NOT_DONE' ? 'active' : ''}`}
            onClick={() => handleFilterChange('NOT_DONE')}
          >
            Not Done
          </button>
          <button
            className={`filter-btn ${filter === 'DONE' ? 'active' : ''}`}
            onClick={() => handleFilterChange('DONE')}
          >
            Done
          </button>
        </div>
      </div>

      <div className="tasks-section">
        <h2>Tasks ({tasks.length})</h2>
        {tasks.length === 0 ? (
          <p className="no-tasks">No tasks to display</p>
        ) : (
          <div className="tasks-list">
            {tasks.map((task) => (
              <Task key={task.id} task={task} />
            ))}
          </div>
        )}
      </div>

      {allTasks.some((task) => task.isDone) && (
        <button onClick={handleClearCompleted} className="clear-completed-btn">
          Clear Completed Tasks
        </button>
      )}
    </div>
  );
};

export default ListTask;
