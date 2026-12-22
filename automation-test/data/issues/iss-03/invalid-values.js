/**
 * HARD-CODED invalid values for PATCH /issues/:issueKey.
 * Source: qa-artifacts/3-test-case-design/TT-3/TC-TT-3-ISS-03-00*.md
 * (kept fixed on purpose - negative cases must be deterministic).
 */

/** TC_TT3_ISS-03_003 / _004 / _005 - fields that must not be patched */
export const FORBIDDEN_BODY = {
  KEY: { key: "ZZ-99" }, //                 _003
  UNKNOWN_FIELD: { foo: "bar" }, //         _004
  STATUS: { status: "In Progress" }, //     _005 (only via transitions)
};

/** TC_TT3_ISS-03_006 */
export const EMPTY_BODY = {};

/** TC_TT3_ISS-03_007 - raw JSON text, sent with Content-Type: application/json */
export const NON_OBJECT_BODY = {
  ARRAY: "[]",
  STRING: '"text"',
  NULL: "null",
};

export const INVALID_TITLE = {
  TOO_SHORT: "ab", //          _008 (2 chars)
  TOO_LONG: "a".repeat(201), // _008
  SPACES: "   ", //            _009
  NULL: null, //               _009
  NUMBER: 123, //              _009
};

export const INVALID_DESCRIPTION = {
  TOO_LONG: "d".repeat(5001), // _010
};

export const INVALID_LABELS = {
  ELEVEN_ITEMS: Array.from({ length: 11 }, () => "x"), // _011
  EMPTY_ITEM: [""], //                                    _011
  TOO_LONG_ITEM: ["x".repeat(21)], //                     _011
};

export const INVALID_STORY_POINTS = {
  BELOW_MIN: -1, //  _012
  ABOVE_MAX: 101, // _012
  DECIMAL: 10.5, //  _012
};

export const INVALID_TYPE = { EPIC: "Epic" }; //         _013
export const INVALID_PRIORITY = { URGENT: "Urgent" }; // _013
export const INVALID_DUE_DATE = { TEXT: "not-a-date" }; // _014
export const INVALID_ASSIGNEE_ID = { TEXT: "not-an-id" }; // _015

/** TC_TT3_ISS-03_016 - issue number that matches no issue: `${projectKey}-9999` */
export const UNKNOWN_ISSUE_NUMBER = 9999;

/** TC_TT3_ISS-03_018 - well-formed ObjectId that matches no user */
export const UNKNOWN_USER_ID = "000000000000000000000000";

/** TC_TT3_ISS-03_019 - key padded by spaces (URL-encoded) */
export const PADDING_SPACE = "%20";
// TC_TT3_ISS-03_015 / _017 (non-member) -> MEMBER_ID in utils/constant.js
// TC_TT3_ISS-03_015 (member assignee)   -> MEMBER_ID_2 in utils/constant.js
// TC_TT3_ISS-03_018 (inactive user)     -> USER_UNACTIVE_ID in utils/constant.js
