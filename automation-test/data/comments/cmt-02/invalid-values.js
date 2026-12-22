/**
 * HARD-CODED invalid values for GET /issues/:issueKey/comments.
 * Source: qa-artifacts/3-test-case-design/TT-4/TC-TT-4-CMT-02-001.md
 * (kept fixed on purpose - negative cases must be deterministic).
 */

/** TC_TT4_CMT-02_003 - valid-format key that matches no issue */
export const UNKNOWN_ISSUE_KEY = "NOPROJECTX-99999";

/** TC_TT4_CMT-02_004 - URL-encoded space used to pad the issue key in the path */
export const PADDING_SPACE = "%20";

/** TC_TT4_CMT-02_005 - well-formed ObjectId that matches no user */
export const UNKNOWN_USER_ID = "000000000000000000000000";
// TC_TT4_CMT-02_005 (inactive user) -> USER_UNACTIVE_ID in utils/constant.js
