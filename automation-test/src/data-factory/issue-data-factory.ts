import { faker } from "@faker-js/faker";

// ---- Constraints ----
export const TITLE_LEN = { min: 3, max: 200 };
export const DESC_MAX = 5000;
export const LABEL_MAX = 20;
export const STORY_POINTS = { MIN: 0, MAX: 100 };

// ---- Primitive field builders ----
export const textOfLength = (length: number | { min: number; max: number }) =>
  faker.string.alpha({ length });

export const buildType = () =>
  faker.helpers.arrayElement(["Story", "Task", "Bug"]);
export const buildPriority = () =>
  faker.helpers.arrayElement(["Low", "Medium", "High"]);
export const buildTitle = () => textOfLength(TITLE_LEN);
export const buildDescription = () => textOfLength({ min: 1, max: 500 });
export const buildDueDate = () => faker.date.future().toISOString();

// ---- Boundary (valid side) ----
export const buildTitleMin = () => textOfLength(TITLE_LEN.min); // 3
export const buildTitleMax = () => textOfLength(TITLE_LEN.max); // 200
export const buildDescriptionMax = () => textOfLength(DESC_MAX); // 5000
export const buildLabels = (count: number) =>
  faker.helpers.multiple(() => textOfLength(LABEL_MAX), { count }); // mỗi label 20 chars

/* ------------------------------------------------------------------ */
/* POST /projects/:key/issues (ISS-01, seed ISS-02/03, CMT-02)         */
/* ------------------------------------------------------------------ */
/** Body hợp lệ chỉ gồm field required. */
export const buildIssueRequiredOnly = () => ({
  type: buildType(),
  title: buildTitle(),
});

/* ------------------------------------------------------------------ */
/* PATCH /issues/:issueKey (ISS-03)                                    */
/* ------------------------------------------------------------------ */
/** Body đủ mọi field được sửa (trừ status). */
export const buildUpdateAllFields = (assigneeId: string) => ({
  title: buildTitle(),
  description: buildDescription(),
  type: buildType(),
  priority: buildPriority(),
  assigneeId,
  labels: [textOfLength(5)],
  storyPoints: faker.number.int({ min: 1, max: 99 }),
  dueDate: buildDueDate(),
});

/* ------------------------------------------------------------------ */
/* GET /projects/:key/issues (ISS-06)                                  */
/*                                                                     */
/* Seed data set (5 issues, tạo một lần trong beforeAll):              */
/*   bugHigh     Bug   High   assignee, [backend]      -> In Progress  */
/*   taskHigh    Task  High   assignee, [backend, api] -> To Do        */
/*   storyMedium Story Medium no assignee, [frontend]  -> To Do        */
/*   taskLow     Task  Low    no assignee              -> In Progress  */
/*   bugMedium   Bug   Medium assignee, dueDate        -> To Do        */
/* ------------------------------------------------------------------ */
export const buildSeedIssues = (assigneeId: string) => ({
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

/** Giá trị filter / pagination hợp lệ (khớp seed data set ở trên). */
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

/** Seed có 5 issue, pageSize 2 => page 2 = 2 item, page 3 = 1 item. */
export const PAGE = {
  DEFAULT_SIZE: 20,
  SIZE: 2,
  SECOND: 2,
  THIRD: 3,
  SIZE_MIN: 1,
  SIZE_MAX: 100,
};

/** Số lượng kỳ vọng theo seed data set. */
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

/* ------------------------------------------------------------------ */
/* Biến thể title - API trim về cùng một giá trị                       */
/* ------------------------------------------------------------------ */
export const titlePadded = (title: string) => `  ${title}  `;

/* ------------------------------------------------------------------ */
/* Giá trị invalid (negative case)                                     */
/* ------------------------------------------------------------------ */
export const INVALID_TYPE = {
  EPIC: "Epic", //   TC_TT3_ISS-01_003, ISS-06_016
  NULL: null, //     TC_TT3_ISS-01_003
  NUMBER: 123, //    TC_TT3_ISS-01_003 (sai kiểu)
} as const;

export const INVALID_TITLE = {
  TOO_SHORT: "ab", //                          TC_TT3_ISS-01_007
  TOO_LONG: "a".repeat(TITLE_LEN.max + 1), //  TC_TT3_ISS-01_007
} as const;

export const INVALID_PRIORITY = {
  URGENT: "Urgent", // TC_TT3_ISS-01_008, ISS-06_016
  EMPTY: "", //        TC_TT3_ISS-01_008
  NUMBER: 5, //        TC_TT3_ISS-01_008
} as const;

export const INVALID_STATUS = { BLOCKED: "Blocked" } as const; // TC_TT3_ISS-06_016
export const INVALID_PAGE_SIZE = { ABOVE_MAX: 101 } as const; //  TC_TT3_ISS-06_014

/** TC_TT3_ISS-03_005 - field không được sửa qua PATCH. */
export const FORBIDDEN_UPDATE = {
  STATUS: { status: "In Progress" },
} as const;

/** TC_TT3_ISS-02_003 - số issue không tồn tại: `${projectKey}-9999`. */
export const UNKNOWN_ISSUE_NUMBER = 9999;
