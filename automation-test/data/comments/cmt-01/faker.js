import { faker } from "@faker-js/faker";

/**
 * Valid-data builders for Comment (src/models/comment.js) - POST /issues/:issueKey/comments.
 *
 * body : required string, 1..2000 chars after trim
 * (issueId / authorId / createdAt / updatedAt are set by the server)
 */
const BODY_LEN = { min: 1, max: 2000 };

export const textOfLength = (length) => faker.string.alpha({ length });

/** Normal valid comment body. */
export const buildBody = () => faker.lorem.sentence(); // TC_TT4_CMT-01_001, _005, _012

// ---- Boundary (valid side) ----
export const buildBodyMin = () => textOfLength(BODY_LEN.min); // 1 char  - TC_TT4_CMT-01_002
export const buildBodyMax = () => textOfLength(BODY_LEN.max); // 2000 chars - TC_TT4_CMT-01_003
