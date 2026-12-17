let nextId = 1;

export function addTask(tasks, title) {
  const cleanTitle = String(title ?? "").trim();
  if (!cleanTitle) return tasks;
  const newTask = { id: nextId++, title: cleanTitle, status: "todo", createdAt: new Date().toISOString() };
  return [...tasks, newTask];
}

export function updateTask(tasks, id, changes) {
  return tasks.map((task) => task.id === id ? { ...task, ...changes } : task);
}

export function completeTask(tasks, id) {
  return updateTask(tasks, id, { status: "done" });
}

export function filterByStatus(tasks, status) {
  return tasks.filter((task) => task.status === status);
}

export function searchTasks(tasks, query) {
  const normalizedQuery = String(query ?? "").trim().toLowerCase();
  if (!normalizedQuery) return tasks;
  return tasks.filter((task) => task.title.toLowerCase().includes(normalizedQuery));
}

export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function getTaskStats(tasks) {
  return {
    total: tasks.length,
    todo: tasks.filter((task) => task.status === "todo").length,
    inProgress: tasks.filter((task) => task.status === "in-progress").length,
    done: tasks.filter((task) => task.status === "done").length,
  };
}

export function isValidTaskTitle(title) {
  return typeof title === "string" && title.trim().length > 0 && title.trim().length <= 100;
}
