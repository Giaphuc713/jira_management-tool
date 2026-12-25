import { faker } from "@faker-js/faker";

/**
 * User data factory - gom toàn bộ builder faker của USR-01, USR-02.
 * Source model: src/models/user.js (email, displayName, isActive - được seed sẵn,
 * không gửi request body).
 *
 * Giá trị invalid (negative case) KHÔNG nằm ở đây - giữ cố định trong
 * data/users/<usr-xx>/invalid-values.js.
 */

/** ObjectId 24-hex đúng format nhưng không thuộc user nào được seed. */
export const buildUnknownUserId = () => faker.database.mongodbObjectId();

/** Số user được seed (alice, bob, carol, dan). */
export const SEEDED_USERS_COUNT = 4;
