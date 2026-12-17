# High-Level Design (HLD) — TypeTasks

## 1. Purpose
TypeTasks is a lightweight personal task board. A user can add tasks, move them through workflow states, search and filter the list, delete tasks, clear completed tasks, and retain data in the same browser.

## 2. Scope and boundaries
The current application is a client-side website built with HTML, CSS, and JavaScript ES modules. It uses localStorage as its persistence layer.

Included:
- Create tasks with title validation.
- Task workflow: To do → In progress → Done.
- Search and status filtering.
- Delete individual tasks and clear completed tasks.
- Display task counts.
- Persist tasks in the current browser.
- Responsive and accessible interface.

Not included:
- Backend server, REST API, or database.
- User accounts, authentication, or multi-user collaboration.
- Cross-device synchronisation, reminders, or notifications.

## 3. Architecture
```text
User
 |
 v
index.html + styles.css
 |
 v
app.js (UI controller)
 |-- reads input and browser events
 |-- maintains current UI state
 |-- renders task list and statistics
 |-- reads/writes browser localStorage
 |
 v
model.js (task-domain functions)
 |-- add/update/complete/delete
 |-- validate title
 |-- search and filter
 |-- calculate statistics
```

## 4. Main modules
- **index.html:** semantic page structure, form controls, filters, task list, feedback region, and module entry point.
- **styles.css:** responsive layout, task presentation, and interaction styling.
- **app.js:** connects DOM events to model operations, manages current task list and view state, persists changes, and renders the UI.
- **model.js:** pure task operations and derived calculations that can be tested independently.
- **localStorage:** stores the task array under `typetasks.tasks.v1` in the current browser.

## 5. Main data flow
1. On startup, app.js reads and parses saved tasks from localStorage.
2. The user action triggers an event listener.
3. app.js validates input where required and calls a model function or applies a status update.
4. The updated task array is saved to localStorage.
5. render() applies the selected status filter and search query, then rebuilds the visible list and statistics.
6. The browser displays the updated state.

## 6. Quality attributes
- **Simplicity:** no build system or remote service is required.
- **Testability:** task-domain functions are separated from DOM code.
- **Usability:** live counts, empty states, and validation feedback explain the current state.
- **Accessibility:** labelled inputs, status feedback, pressed states, and descriptive delete labels.
- **Resilience:** storage parsing and writes are guarded with error handling.

## 7. Constraints and future work
Data is stored only in one browser profile. Clearing browser storage removes saved tasks. A production multi-user version would need a backend, authenticated users, and persistent database storage; those components are not implemented in this repository.
