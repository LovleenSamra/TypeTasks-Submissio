# Low-Level Design (LLD) — TypeTasks

## 1. Technology and entry points
- HTML5: `index.html`
- CSS: `styles.css`
- JavaScript ES modules: `app.js` and `model.js`
- Browser localStorage
- Node.js test runner for model unit tests

The HTML loads `app.js` with `type="module"`.

## 2. Task data model
A task record contains:
- `id`: locally generated numeric identifier.
- `title`: trimmed task title.
- `status`: `todo`, `in-progress`, or `done`.
- `createdAt`: ISO timestamp created when the task is added.

The task array is persisted under `typetasks.tasks.v1`.

## 3. Module responsibilities
### model.js
- `addTask(tasks, title)`: trims the title and returns a new array containing a new task; blank titles return the original array.
- `updateTask(tasks, id, changes)`: returns a new array with the matching task copied and updated.
- `completeTask(tasks, id)`: changes the matching task status to done.
- `filterByStatus(tasks, status)`: returns tasks matching one status.
- `searchTasks(tasks, query)`: case-insensitive title search; an empty query returns the original list.
- `deleteTask(tasks, id)`: returns a new array without the selected task.
- `getTaskStats(tasks)`: calculates total, todo, in-progress, and done counts.
- `isValidTaskTitle(title)`: accepts only strings with 1–100 non-whitespace characters after trimming.

### app.js
- Loads and saves tasks using guarded localStorage access.
- Keeps `currentFilter` and `searchQuery` as view state.
- Registers click, keydown, and input event handlers.
- `createTask()` validates the title, calls addTask, clears the input, persists, and re-renders.
- `render()` applies current filters, creates DOM elements, displays empty-state text, updates statistics, and disables Clear completed when there are no completed tasks.
- Task action buttons advance workflow state or delete a task.
- Clear completed removes all tasks whose status is done.

### index.html
Provides stable element IDs consumed by app.js: title, add, list, chips, empty, search, stats, clear-done, and feedback.

## 4. Workflow state transitions
```text
todo --Start--> in-progress --Complete--> done
  \                                      |
   \--------------- Delete -------------/
```
Completed tasks have a disabled Done button. A task can be deleted from any status.

## 5. Validation and error handling
- A title must contain 1–100 non-whitespace characters.
- Invalid input displays feedback and returns focus to the title input.
- localStorage read/JSON parse errors are caught; the app starts with an empty task list.
- localStorage write errors are caught and surfaced to the user through feedback.
- Filter values are checked against the supported set before being applied.
- DOM task titles are inserted with textContent rather than HTML string interpolation.

## 6. Rendering and filtering
render() starts from the in-memory task array, applies the selected status filter, then applies the search query. It replaces the task-list children with newly constructed elements and updates counts from getTaskStats().

## 7. Testing
The task-domain module is separated from DOM operations so its functions can be tested using Node.js tests. The project includes automated unit tests for model behaviour.

## 8. Current limitations
There is no API, server-side validation, authentication, SQL/NoSQL persistence, or multi-user data isolation. localStorage is a browser-only persistence mechanism, not a remote database. Numeric task ID generation is local to the running page and is not intended as a globally unique identifier.
