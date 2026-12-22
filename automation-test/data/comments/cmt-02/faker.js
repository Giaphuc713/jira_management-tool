import { faker } from "@faker-js/faker";

/**
 * Valid-data builders for GET /issues/:issueKey/comments (CMT-02).
 * Source: src/models/comment.js, src/models/issue.js, src/models/project.js
 *
 * project key : /^[A-Z]{2,10}$/ - used to create the parent project
 * type        : Story | Task | Bug
 * title       : 3..200 chars after trim
 * comment body: required string, 1..2000 chars after trim
 */
const TITLE_LEN = { min: 3, max: 200 };

/** Project key /^[A-Z]{2,10}$/ - parent project of the test issues. */
export const buildProjectKey = () =>
  faker.string.alpha({ length: { min: 2, max: 10 }, casing: "upper" });

/** Required-only valid POST /projects/:key/issues body. */
export const buildIssueRequiredOnly = () => ({
  type: faker.helpers.arrayElement(["Story", "Task", "Bug"]),
  title: faker.string.alpha({ length: TITLE_LEN }),
});

/** Normal valid comment body (C1, C2, C3 are created in order). */
export const buildBody = () => faker.lorem.sentence();
