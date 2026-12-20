import { faker } from "@faker-js/faker";

/**
 * Valid-data builders for Project (src/models/project.js).
 * Uses the global faker; seed it with `seedFaker(testInfo)` in beforeEach.
 *
 * key         : /^[A-Z]{2,10}$/ (API upper-cases + trims)
 * name        : 3..100 chars after trim
 * description : optional, <= 1000 chars
 */
const KEY_LEN = { min: 2, max: 10 };
const NAME_LEN = { min: 3, max: 100 };
const DESC_MAX = 1000;

export const keyOfLength = (length) =>
  faker.string.alpha({ length, casing: "upper" });
export const textOfLength = (length) => faker.string.alpha({ length });

export const buildKey = () => keyOfLength(faker.number.int(KEY_LEN));
export const buildName = () => faker.string.alpha({ length: NAME_LEN }); // 3..100 chars
export const buildDescription = () =>
  faker.string.alpha({ length: { min: 1, max: DESC_MAX } }); // 1..1000 chars

/** Full valid POST /projects body. */
export const buildProject = () => ({
  key: buildKey(),
  name: buildName(),
  description: buildDescription(),
});

/** Without the optional description. */
export const buildProjectRequiredOnly = () => ({
  key: buildKey(),
  name: buildName(),
});

// ---- Boundary (valid side) ----
export const buildKeyMin = () => keyOfLength(KEY_LEN.min); // 2
export const buildKeyMax = () => keyOfLength(KEY_LEN.max); // 10
export const buildNameMin = () => textOfLength(NAME_LEN.min); // 3
export const buildNameMax = () => textOfLength(NAME_LEN.max); // 100
export const buildDescriptionMax = () => textOfLength(DESC_MAX); // 1000

// ---- Key variants that must map to the same project ----
export const keyAsLower = (key) => key.toLowerCase();
export const keyPadded = (key) => `  ${key}  `;
export const keyMixedCase = (key) =>
  [...key]
    .map((c, i) => (i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()))
    .join("");
