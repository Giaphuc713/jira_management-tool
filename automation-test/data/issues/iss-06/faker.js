import { faker } from "@faker-js/faker";

/**
 * Valid-data builders for GET /projects/:key/issues (ISS-06).
 * Source: src/models/issue.js, src/routes/issues.js
 *
 * Seed data set (5 issues, built once in beforeAll):
 *   bugHigh      Bug   High   assignee, labels [backend]      -> transitioned to In Progress
 *   taskHigh     Task  High   assignee, labels [backend, api] -> To Do
 *   storyMedium  Story Medium no assignee, labels [frontend]  -> To Do
 *   taskLow      Task  Low    no assignee                     -> transitioned to In Progress
 *   bugMedium    Bug   Medium assignee, dueDate               -> To Do
 */
const TITLE_LEN = { min: 3, max: 200 };

/** Project key /^[A-Z]{2,10}$/ - used to create the parent project. */
export const buildProjectKey = () =>
  faker.string.alpha({ length: { min: 2, max: 10 }, casing: "upper" });

export const buildTitle = () => faker.string.alpha({ length: TITLE_LEN });
export const buildDueDate = () => faker.date.future().toISOString();

/** Seed payloads for POST /projects/:key/issues. */
export const buildSeedIssues = (assigneeId) => ({
  bugHigh: {
    type: "Bug",
    title: buildTitle(),
    priority: "High",
    assigneeId,
    labels: ["backend"],
    dueDate: buildDueDate(),
  },
  taskHigh: {
    type: "Task",
    title: buildTitle(),
    priority: "High",
    assigneeId,
    labels: ["backend", "api"],
  },
  storyMedium: {
    type: "Story",
    title: buildTitle(),
    priority: "Medium",
    labels: ["frontend"],
  },
  taskLow: { type: "Task", title: buildTitle(), priority: "Low" },
  bugMedium: {
    type: "Bug",
    title: buildTitle(),
    priority: "Medium",
    assigneeId,
    dueDate: buildDueDate(),
  },
});

/** Valid filter / pagination values (match the seed data set above). */
export const FILTER = {
  STATUS: "In Progress",
  STATUS_TODO: "To Do",
  PRIORITY: "High",
  PRIORITY_MEDIUM: "Medium",
  TYPE: "Bug",
  TYPE_TASK: "Task",
  LABEL: "backend",
};

export const SORT = {
  CREATED_AT: "createdAt",
  PRIORITY: "priority",
  DUE_DATE: "dueDate",
};

/** Seed has 5 issues, so pageSize 2 => page 2 = 2 items, page 3 = 1 item. */
export const PAGE = {
  DEFAULT_SIZE: 20,
  SIZE: 2,
  SECOND: 2,
  THIRD: 3,
  SIZE_MIN: 1,
  SIZE_MAX: 100,
};

/** Counts expected from the seed data set. */
export const EXPECTED = {
  TOTAL: 5,
  IN_PROGRESS: 2,
  HIGH: 2,
  BUG: 2,
  ASSIGNEE: 3,
  LABEL_BACKEND: 2,
  TODO_MEDIUM: 2,
  TASK_ASSIGNEE_HIGH: 1,
};
