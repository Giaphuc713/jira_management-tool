import { faker } from "@faker-js/faker";

/**
 * Valid-data builders for USR-01 - caller identification via `X-User-Id`
 * (GET /users, GET /projects). User model: src/models/user.js
 * (email, displayName, isActive - seeded; no request body is sent).
 */

/** Well-formed 24-hex ObjectId that does not belong to any seeded user. */
export const buildUnknownUserId = () => faker.database.mongodbObjectId(); // TC_TT1_USR-01_003, _005, _008
