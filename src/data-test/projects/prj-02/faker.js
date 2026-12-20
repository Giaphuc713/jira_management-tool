import { faker } from "@faker-js/faker";

export const buildKey = () =>
  faker.string.alpha({ length: { min: 2, max: 10 }, casing: "upper" });
export const buildName = () =>
  faker.string.alpha({ length: { min: 3, max: 100 } });

/** Body for POST /projects (caller becomes Admin). */
export const buildProject = () => ({
  key: buildKey(),
  name: buildName(),
});

/** Body for POST /projects/:key/members (userId is supplied by the test). */
export const buildMemberRole = () =>
  faker.helpers.arrayElement(["Admin", "Member", "Viewer"]);
