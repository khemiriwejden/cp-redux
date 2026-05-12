import { ADD_TASK, REMOVE_TASK, TOGGLE_TASK, EDIT_TASK, SET_FILTER } from './actions';

const initialState = {
  tasks: [],
  filter: 'ALL', // ALL, DONE, NOT_DONE
};

let taskIdCounter = 1;

export const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            id: taskIdCounter++,
            description: action.payload,
            isDone: false,
          },
        ],
      };

    case REMOVE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload ? { ...task, isDone: !task.isDone } : task
        ),
      };

    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, description: action.payload.description }
            : task
        ),
      };

    case SET_FILTER:
      return {
        ...state,
        filter: action.payload,
      };

    default:
      return state;
  }
};

export const getFilteredTasks = (state) => {
  const { tasks, filter } = state;
  switch (filter) {
    case 'DONE':
      return tasks.filter((task) => task.isDone);
    case 'NOT_DONE':
      return tasks.filter((task) => !task.isDone);
    case 'ALL':
    default:
      return tasks;
  }
};
