import { addTask, completeTask, filterByStatus, searchTasks, deleteTask, getTaskStats, isValidTaskTitle } from "./model.js";

const STORAGE_KEY = "typetasks.tasks.v1";
let tasks = loadTasks();
let currentFilter = "all";
let searchQuery = "";

const titleInput = document.getElementById("title");
const addButton = document.getElementById("add");
const list = document.getElementById("list");
const chips = document.getElementById("chips");
const emptyMessage = document.getElementById("empty");
const searchInput = document.getElementById("search");
const stats = document.getElementById("stats");
const clearButton = document.getElementById("clear-done");
const feedback = document.getElementById("feedback");

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Could not load saved tasks:", error);
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Could not save tasks:", error);
    showFeedback("Your browser could not save this change. Check storage settings.");
  }
}

function showFeedback(message) {
  feedback.textContent = message;
  feedback.hidden = false;
}

function render() {
  list.replaceChildren();
  let visibleTasks = currentFilter === "all" ? tasks : filterByStatus(tasks, currentFilter);
  visibleTasks = searchTasks(visibleTasks, searchQuery);
  emptyMessage.hidden = visibleTasks.length !== 0;
  emptyMessage.textContent = tasks.length === 0 ? "No tasks yet. Add your first one!" : "No tasks match this view.";

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task";
    const taskTitle = document.createElement("span");
    taskTitle.className = "task-title";
    taskTitle.textContent = task.title;
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = task.status;
    const advanceButton = document.createElement("button");

    if (task.status === "todo") {
      advanceButton.textContent = "Start →";
      advanceButton.addEventListener("click", () => {
        tasks = tasks.map((current) => current.id === task.id ? { ...current, status: "in-progress" } : current);
        saveTasks(); render();
      });
    } else if (task.status === "in-progress") {
      advanceButton.textContent = "Complete ✓";
      advanceButton.addEventListener("click", () => {
        tasks = completeTask(tasks, task.id); saveTasks(); render();
      });
    } else {
      advanceButton.textContent = "Done ✓";
      advanceButton.disabled = true;
    }

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete " + task.title);
    deleteButton.addEventListener("click", () => {
      tasks = deleteTask(tasks, task.id); saveTasks(); render();
    });
    item.append(taskTitle, badge, advanceButton, deleteButton);
    list.appendChild(item);
  });

  const counts = getTaskStats(tasks);
  stats.textContent = `${counts.total} total · ${counts.todo} to do · ${counts.inProgress} in progress · ${counts.done} done`;
  clearButton.disabled = counts.done === 0;
}

function createTask() {
  const title = titleInput.value;
  if (!isValidTaskTitle(title)) {
    showFeedback("Enter a task with 1–100 characters.");
    titleInput.focus();
    return;
  }
  tasks = addTask(tasks, title);
  titleInput.value = "";
  feedback.hidden = true;
  saveTasks();
  render();
}

addButton.addEventListener("click", createTask);
titleInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") createTask();
});
searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  render();
});
clearButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => task.status !== "done");
  saveTasks(); render();
});

chips.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    if (["all", "todo", "in-progress", "done"].includes(selectedFilter)) {
      currentFilter = selectedFilter;
      chips.querySelectorAll("button").forEach((chip) => {
        chip.classList.toggle("active", chip === button);
        chip.setAttribute("aria-pressed", String(chip === button));
      });
      render();
    }
  });
});

render();
