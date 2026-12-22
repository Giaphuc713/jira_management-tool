/**
 * HARD-CODED invalid values for GET /projects/:key/issues.
 * Source: qa-artifacts/3-test-case-design/TT-3/TC-TT-3-ISS-06-00*.md
 * (kept fixed on purpose - negative cases must be deterministic).
 */
export const INVALID_STATUS = { BLOCKED: "Blocked" }; //  TC_TT3_ISS-06_016
export const INVALID_PRIORITY = { URGENT: "Urgent" }; //  TC_TT3_ISS-06_016
export const INVALID_TYPE = { EPIC: "Epic" }; //          TC_TT3_ISS-06_016

export const INVALID_SORT = { TITLE: "title" }; //        TC_TT3_ISS-06_015

export const INVALID_PAGE_SIZE = { ABOVE_MAX: 101 }; //   TC_TT3_ISS-06_014

/** TC_TT3_ISS-06_008 - label carried by no issue */
export const LABEL_NOT_USED = "label-not-used";

/** TC_TT3_ISS-06_018 - valid-format key that matches no project */
export const UNKNOWN_PROJECT_KEY = "NOPROJECTX";

/** TC_TT3_ISS-06_020 - well-formed ObjectId that matches no user */
export const UNKNOWN_USER_ID = "000000000000000000000000";
// TC_TT3_ISS-06_019 (non-member)    -> MEMBER_ID in utils/constant.js
// TC_TT3_ISS-06_020 (inactive user) -> USER_UNACTIVE_ID in utils/constant.js
