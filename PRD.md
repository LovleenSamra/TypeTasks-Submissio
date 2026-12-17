# Product Requirements Document (PRD) — TypeTasks

## 1. Product overview
**Product:** TypeTasks — Personal Task Board  
**Type:** Single-user task management web application  
**Current implementation:** HTML, CSS, JavaScript ES modules, and browser localStorage.

## 2. Problem statement
People need a small, uncomplicated way to capture tasks and see what needs doing, what is in progress, and what is complete. TypeTasks keeps these actions together in one simple board.

## 3. Goals
- Add tasks quickly.
- Prevent blank or excessively long task titles.
- Track task progress through three statuses.
- Find tasks using text search and status filters.
- Remove individual tasks or clear completed work.
- Preserve tasks after a same-browser refresh.
- Make current workload visible through counts.

## 4. Intended user
A single person managing a personal task list in one browser. The current release does not support teams, shared projects, or multiple accounts.

## 5. Functional requirements
| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | Create task | Valid title creates a task with todo status and creation timestamp. |
| FR-02 | Validate title | Blank titles and titles over 100 characters are rejected with visible feedback. |
| FR-03 | Start task | A todo task can move to in-progress. |
| FR-04 | Complete task | An in-progress task can move to done. |
| FR-05 | Delete task | User can delete a task from any status. |
| FR-06 | Filter by status | All, todo, in-progress, and done views show the matching tasks. |
| FR-07 | Search | Search finds task titles without case sensitivity. |
| FR-08 | Clear completed | One action removes all done tasks; control is disabled when none are done. |
| FR-09 | Show statistics | UI displays total, todo, in-progress, and done counts. |
| FR-10 | Persist tasks | Tasks are restored from localStorage on a subsequent page load in the same browser. |
| FR-11 | Empty states | UI distinguishes an empty task list from a filter/search with no matches. |

## 6. Non-functional requirements
- **Usability:** common actions are visible and require minimal navigation.
- **Accessibility:** inputs have labels, feedback is announced through a status region, and buttons expose their pressed/disabled state where applicable.
- **Maintainability:** domain logic is separated from DOM rendering.
- **Testability:** model functions can be tested independently of the browser UI.
- **Resilience:** malformed storage data and storage write failures are handled without an uncaught application error.
- **Responsive design:** the interface remains usable on narrow screens.

## 7. Out of scope
Accounts, login, shared task boards, cloud synchronisation, notifications, due dates, file attachments, backend APIs, and database storage are not included in the current version.

## 8. Success criteria
The current release meets its goals when the functional requirements can be demonstrated, invalid titles are rejected, status changes and deletion update the list and counts, search/filter combinations work, and saved tasks remain after a same-browser refresh.

## 9. Assumptions and risks
- The user uses the same browser profile to retrieve saved tasks.
- Browser storage may be cleared, disabled, or unavailable.
- There is no server backup or cross-device recovery.
- The app is intended for a personal list rather than concurrent multi-user editing.

## 10. Future enhancements
Possible future work includes due dates, priority labels, project grouping, reminders, account-based sync, a backend API, and database persistence. These are not part of the current implementation.
