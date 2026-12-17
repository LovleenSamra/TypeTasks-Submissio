import test from "node:test";
import assert from "node:assert/strict";
import { addTask, completeTask, deleteTask, filterByStatus, searchTasks, getTaskStats, isValidTaskTitle } from "../model.js";

test("adds trimmed non-empty tasks without mutating the original list", () => {
  const original = [];
  const result = addTask(original, "  Read notes  ");
  assert.equal(original.length, 0);
  assert.equal(result[0].title, "Read notes");
  assert.equal(result[0].status, "todo");
});

test("rejects blank titles", () => {
  assert.deepEqual(addTask([], "   "), []);
  assert.equal(isValidTaskTitle("  "), false);
  assert.equal(isValidTaskTitle("Study"), true);
});

test("completes, filters, searches, and deletes tasks", () => {
  let tasks = addTask([], "Study JavaScript");
  tasks = addTask(tasks, "Read a book");
  tasks = completeTask(tasks, tasks[0].id);
  assert.equal(filterByStatus(tasks, "done").length, 1);
  assert.equal(searchTasks(tasks, "javascript").length, 1);
  tasks = deleteTask(tasks, tasks[1].id);
  assert.equal(tasks.length, 1);
});

test("returns accurate task statistics", () => {
  let tasks = addTask([], "One");
  tasks = addTask(tasks, "Two");
  tasks = completeTask(tasks, tasks[1].id);
  assert.deepEqual(getTaskStats(tasks), { total: 2, todo: 1, inProgress: 0, done: 1 });
});
