import { faker } from "@faker-js/faker";

/**
 * Valid-data builders for GET /issues/:issueKey (ISS-02).
 * Source: src/models/issue.js, src/models/project.js
 *
 * project key : /^[A-Z]{2,10}$/ (API upper-cases + trims issue key)
 * type        : Story | Task | Bug (required)
 * title       : 3..200 chars after trim (required)
 */

/** Project key used to create the parent project. */
export const buildProjectKey = () =>
  faker.string.alpha({ length: { min: 2, max: 10 }, casing: "upper" });

export const buildType = () =>
  faker.helpers.arrayElement(["Story", "Task", "Bug"]);
export const buildTitle = () => faker.string.alpha({ length: { min: 3, max: 200 } });

/** Required-only valid POST /projects/:key/issues body. */
export const buildIssueRequiredOnly = () => ({
  type: buildType(),
  title: buildTitle(),
});
