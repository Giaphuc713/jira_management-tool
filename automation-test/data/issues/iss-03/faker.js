import { faker } from "@faker-js/faker";

/**
 * Valid-data builders for PATCH /issues/:issueKey (ISS-03).
 * Source: src/models/issue.js, src/models/project.js
 *
 * project key : /^[A-Z]{2,10}$/
 * type        : Story | Task | Bug
 * title       : 3..200 chars after trim
 * description : optional, <= 5000 chars
 * priority    : Low | Medium | High
 * labels      : max 10 items, each 1..20 chars
 * storyPoints : integer 0..100 or null
 * dueDate     : ISO date-time or null
 */
const TITLE_LEN = { min: 3, max: 200 };
const DESC_MAX = 5000;
const LABEL_MAX = 20;

export const STORY_POINTS = { MIN: 0, MAX: 100 };

export const textOfLength = (length) => faker.string.alpha({ length });

/** Project key /^[A-Z]{2,10}$/ - used to create the parent project. */
export const buildProjectKey = () =>
  faker.string.alpha({ length: { min: 2, max: 10 }, casing: "upper" });

export const buildType = () =>
  faker.helpers.arrayElement(["Story", "Task", "Bug"]);
export const buildPriority = () =>
  faker.helpers.arrayElement(["Low", "Medium", "High"]);
export const buildTitle = () => faker.string.alpha({ length: TITLE_LEN });
export const buildDescription = () => faker.string.alpha({ length: { min: 1, max: 500 } });
export const buildDueDate = () => faker.date.future().toISOString();

/** Required-only valid POST /projects/:key/issues body (seed issue). */
export const buildIssueRequiredOnly = () => ({
  type: buildType(),
  title: buildTitle(),
});

/** TC_TT3_ISS-03_001 - body with every editable field (status excluded). */
export const buildUpdateAllFields = (assigneeId) => ({
  title: buildTitle(),
  description: buildDescription(),
  type: buildType(),
  priority: buildPriority(),
  assigneeId,
  labels: [textOfLength(5)],
  storyPoints: faker.number.int({ min: 1, max: 99 }),
  dueDate: buildDueDate(),
});

// ---- Boundary (valid side) ----
export const buildTitleMin = () => textOfLength(TITLE_LEN.min); // 3
export const buildTitleMax = () => textOfLength(TITLE_LEN.max); // 200
export const buildDescriptionMax = () => textOfLength(DESC_MAX); // 5000
export const buildLabels = (count) =>
  faker.helpers.multiple(() => textOfLength(LABEL_MAX), { count }); // each 20 chars
