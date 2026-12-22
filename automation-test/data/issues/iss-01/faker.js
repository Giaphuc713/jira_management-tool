import { faker } from "@faker-js/faker";

const TITLE_LEN = { min: 3, max: 200 };
const DESC_MAX = 5000;

export const textOfLength = (length) => faker.string.alpha({ length });

export const buildProjectKey = () =>
  faker.string.alpha({ length: { min: 2, max: 10 }, casing: "upper" });

export const buildType = () =>
  faker.helpers.arrayElement(["Story", "Task", "Bug"]);
export const buildPriority = () =>
  faker.helpers.arrayElement(["Low", "Medium", "High"]);
export const buildTitle = () => faker.string.alpha({ length: TITLE_LEN });

/** Required-only valid POST /projects/:key/issues body. */
export const buildIssueRequiredOnly = () => ({
  type: buildType(),
  title: buildTitle(),
});

// ---- Boundary (valid side) ----
export const buildTitleMin = () => textOfLength(TITLE_LEN.min); // 3
export const buildTitleMax = () => textOfLength(TITLE_LEN.max); // 200
export const buildDescriptionMax = () => textOfLength(DESC_MAX); // 5000
