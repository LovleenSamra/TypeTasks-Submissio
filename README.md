# TypeTasks — Personal Task Board

TypeTasks is a lightweight task manager built with **HTML, CSS, and JavaScript ES modules**.

## Features
- Add tasks with input validation.
- Move tasks through To do → In progress → Done.
- Delete tasks and clear all completed tasks.
- Filter tasks by status and search by task title.
- View live counts for total, to-do, in-progress, and completed tasks.
- Persist tasks in browser local storage so they remain after a refresh.
- Responsive layout, accessible labels, keyboard Enter-to-add, and status feedback.

## Project structure
- `index.html` — accessible page structure and controls.
- `styles.css` — responsive layout and component styling.
- `app.js` — DOM events, rendering, browser storage, and UI state.
- `model.js` — task operations, validation, search, filtering, and statistics.
- `test/model.test.js` — automated unit tests for task model behaviour.

## Run locally
Open `index.html` in a browser. Because the app uses JavaScript modules, run it through a local static server if your browser blocks module loading from a file URL.

For example, with Node.js:
```bash
npx serve .
``

## Run tests
Requires Node.js 20 or newer:
```bash
npm test
``

## Concepts demonstrated
JavaScript modules, functions, immutable array updates, DOM manipulation, event handling, input validation, local storage, search and filtering, responsive CSS, and unit testing.

## Data and limitations
Tasks are stored in the current browser's local storage. There is no remote backend, account system, or cross-device synchronisation.
