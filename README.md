# Redux ToDo Application

A modern, fully-featured ToDo application built with React and Redux for state management. This application demonstrates Redux best practices including action creators, reducers, and state selectors.

## Features

- ✅ **Add Tasks** - Create new tasks with descriptions
- ✅ **Edit Tasks** - Modify task descriptions inline
- ✅ **Toggle Task Status** - Mark tasks as done/not done
- ✅ **Delete Tasks** - Remove individual tasks
- ✅ **Filter Tasks** - View all tasks, completed tasks, or incomplete tasks
- ✅ **Clear Completed** - Bulk delete all completed tasks
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile devices

## Project Structure

```
src/
├── components/
│   ├── AddTask.js          # Component for adding new tasks
│   ├── AddTask.css
│   ├── ListTask.js         # Component for displaying and filtering tasks
│   ├── ListTask.css
│   ├── Task.js             # Individual task item component
│   └── Task.css
├── redux/
│   ├── actions.js          # Redux action creators
│   ├── reducers.js         # Redux reducer and selectors
│   └── store.js            # Redux store configuration
├── App.js                  # Main application component
├── App.css
├── index.js                # Application entry point
├── index.css
└── public/
    └── index.html          # HTML template

```

## Task Structure

Each task has the following properties:

```javascript
{
  id: number,           // Unique identifier
  description: string,  // Task description
  isDone: boolean       // Completion status
}
```

## Redux State

The application state is organized as follows:

```javascript
{
  tasks: [
    { id: 1, description: "Task 1", isDone: false },
    { id: 2, description: "Task 2", isDone: true }
  ],
  filter: "ALL"  // Can be "ALL", "DONE", or "NOT_DONE"
}
```

## Installation & Usage

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   The application will open in your browser at `http://localhost:3000`

3. **Build for production:**
   ```bash
   npm run build
   ```

## Components

### AddTask
Handles adding new tasks to the Redux store. Users can:
- Type task descriptions in the input field
- Press Enter or click "Add Task" to submit
- Input validation prevents empty tasks

### ListTask
Displays tasks with filtering capabilities:
- **All Tasks** - Shows all tasks
- **Not Done** - Shows incomplete tasks
- **Done** - Shows completed tasks
- Displays task count for current filter
- "Clear Completed Tasks" button for bulk deletion

### Task
Individual task item with the following actions:
- **Checkbox** - Toggle completion status
- **Edit** - Inline editing of task descriptions
- **Delete** - Remove the task

## Redux Actions

- `addTask(description)` - Add a new task
- `removeTask(id)` - Delete a task
- `toggleTask(id)` - Toggle task completion status
- `editTask(id, description)` - Update task description
- `setFilter(filter)` - Change the active filter

## Technologies Used

- **React 18** - UI library
- **Redux** - State management
- **React-Redux** - Redux bindings for React
- **CSS3** - Styling with modern features (gradients, flexbox)

## Styling

The application features:
- Modern gradient header
- Responsive layout (mobile-first design)
- Smooth transitions and hover effects
- Color-coded buttons for different actions
- Accessible form inputs

## Getting Help

If you encounter any issues:
1. Ensure all dependencies are installed: `npm install`
2. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
3. Check the browser console for error messages
4. Verify Node.js version: `node --version`

## Future Enhancements

- Local storage persistence
- Task priority levels
- Due dates for tasks
- Task categories/tags
- Dark mode support
- Export/import functionality
