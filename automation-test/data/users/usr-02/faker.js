import { faker } from "@faker-js/faker";

/**
 * Valid-data builders for USR-02 - GET /users (caller via `X-User-Id`).
 * User model: src/models/user.js (email, displayName, isActive - seeded;
 * no request body is sent, data rules are verified on the returned list).
 */

/** Well-formed 24-hex ObjectId that does not belong to any seeded user. */
export const buildUnknownUserId = () => faker.database.mongodbObjectId(); // TC_TT1_USR-02_006

/** Number of seeded users (alice, bob, carol, dan). */
export const SEEDED_USERS_COUNT = 4; // TC_TT1_USR-02_001
