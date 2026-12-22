/**
 * HARD-CODED invalid values for POST /issues/:issueKey/comments.
 * Source: qa-artifacts/3-test-case-design/TT-4/TC-TT-4-CMT-01-00*.md
 * (kept fixed on purpose - negative cases must be deterministic).
 */
export const INVALID_BODY = {
  TOO_LONG: "a".repeat(2001), // TC_TT4_CMT-01_004 (2001 chars, max+1)
  EMPTY: "", //                  TC_TT4_CMT-01_007 (0 chars, min-1)
  WHITESPACE: "     ", //         TC_TT4_CMT-01_008 (5 spaces)
};

/** TC_TT4_CMT-01_006 - `body` key is missing */
export const MISSING_BODY = {};

/** TC_TT4_CMT-01_009 - unclosed JSON */
export const MALFORMED_JSON = '{ "body": "abc"';

/** TC_TT4_CMT-01_010 - padded body, API trims it to "padded text" */
export const PADDED_BODY = "   padded text   ";
export const PADDED_BODY_TRIMMED = "padded text";

/** TC_TT4_CMT-01_005 - URL-encoded space used to pad the issue key in the path */
export const PADDING_SPACE = "%20";

/** TC_TT4_CMT-01_011 - valid-format key that matches no issue */
export const UNKNOWN_ISSUE_KEY = "NOPROJECTX-99999";
export const ORPHAN_BODY = "Orphan comment";

/** TC_TT4_CMT-01_012 - well-formed ObjectId that matches no user */
export const UNKNOWN_USER_ID = "000000000000000000000000";
export const UNAUTHENTICATED_BODY = "Unauthenticated attempt";
// TC_TT4_CMT-01_012 (inactive user) -> USER_UNACTIVE_ID in utils/constant.js
