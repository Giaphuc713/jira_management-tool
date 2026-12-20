import { faker } from "@faker-js/faker";

/**
 * Valid-data builders for POST /projects/:key/members (PRJ-04).
 * Source: src/models/project.js
 *
 * key         : /^[A-Z]{2,10}$/ (API upper-cases + trims)
 * name        : 3..100 chars after trim
 * member.role : "Admin" | "Member" | "Viewer"
 */
export const buildKey = () =>
  faker.string.alpha({ length: { min: 2, max: 10 }, casing: "upper" });
export const buildName = () =>
  faker.string.alpha({ length: { min: 3, max: 100 } });
export const buildDescription = () =>
  faker.string.alpha({ length: { min: 1, max: 1000 } });

/** Body for POST /projects (caller becomes Admin). */
export const buildProject = () => ({
  key: buildKey(),
  name: buildName(),
  description: buildDescription(),
});

/** Role values accepted by the API (enum in memberSchema). */
export const ROLE = {
  ADMIN: "Admin",
  MEMBER: "Member",
  VIEWER: "Viewer",
};

/** Body for POST /projects/:key/members. */
export const buildMember = (userId, role) => ({ userId, role });

/** Key variants that must resolve to the same project (TC_014). */
export const keyAsLower = (key) => key.toLowerCase();
export const keyPadded = (key) => `%20${key}%20`; // URL-encoded spaces

/** Key of a project that was never created (TC_013). */
export const buildMissingKey = () =>
  faker.string.alpha({ length: 10, casing: "upper" });
