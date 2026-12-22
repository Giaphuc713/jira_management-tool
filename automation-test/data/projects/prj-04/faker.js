import { faker } from "@faker-js/faker";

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

export const ROLE = {
  ADMIN: "Admin",
  MEMBER: "Member",
  VIEWER: "Viewer",
};

export const buildMember = (userId, role) => ({ userId, role });

export const keyAsLower = (key) => key.toLowerCase();
export const keyPadded = (key) => `%20${key}%20`;

export const buildMissingKey = () =>
  faker.string.alpha({ length: 10, casing: "upper" });
