/**
 * HARD-CODED invalid values for GET /issues/:issueKey.
 * Source: qa-artifacts/3-test-case-design/TT-3/TC-TT-3-ISS-02-00*.md
 * (kept fixed on purpose - negative cases must be deterministic).
 */

/** TC_TT3_ISS-02_003 / _004 - issue number that matches no issue: `${projectKey}-9999` */
export const UNKNOWN_ISSUE_NUMBER = 9999;

/** TC_TT3_ISS-02_002 - key padded by spaces (URL-encoded) */
export const PADDING_SPACE = "%20";

/** TC_TT3_ISS-02_005 - well-formed ObjectId that matches no user */
export const UNKNOWN_USER_ID = "000000000000000000000000";

/** TC_TT3_ISS-02_006 - malformed keys (observation only, any 500 is a defect) */
export const MALFORMED_KEY = {
  ZERO: "WEB-0",
  TEXT: "abc",
  HUGE_NUMBER: "WEB-99999999999999999999",
};
// TC_TT3_ISS-02_004 (non-member)    -> MEMBER_ID in utils/constant.js
// TC_TT3_ISS-02_004 (viewer)        -> MEMBER_ID_2 in utils/constant.js
// TC_TT3_ISS-02_005 (inactive user) -> USER_UNACTIVE_ID in utils/constant.js
