/**
 * HARD-CODED invalid values for POST /projects.
 * Source: qa-artifacts/3-test-case-design/TT-2/TC-TT-2-PRJ-01-00*.md
 * (kept fixed on purpose - negative cases must be deterministic).
 */
export const INVALID_KEY = {
  TOO_SHORT: "A", //            TC_TT2_PRJ-01_004 (1 letter)
  TOO_LONG: "ABCDEFGHIJK", //   TC_TT2_PRJ-01_005 (11 letters)
  WITH_DIGITS: "AB12", //       TC_TT2_PRJ-01_008
  WITH_HYPHEN: "AB-C", //       TC_TT2_PRJ-01_008
  EMPTY: "", //                 TC_TT2_PRJ-01_009
  WHITESPACE: "     ", //       TC_TT2_PRJ-01_010
  NULL: null, //                TC_TT2_PRJ-01_012
};

export const INVALID_NAME = {
  TOO_SHORT: "ab", //                    TC_TT2_PRJ-01_014 (2 chars)
  TOO_LONG: "N".repeat(101), //          TC_TT2_PRJ-01_017
  WHITESPACE: "     ", //                TC_TT2_PRJ-01_018
};

export const INVALID_DESCRIPTION = {
  TOO_LONG: "D".repeat(1001), //         TC_TT2_PRJ-01_021
};

/** TC_TT2_PRJ-01_023 - raw body, missing closing brace */
export const MALFORMED_JSON_BODY = '{"key": "ABC", "name": "Bad JSON"';

/** TC_TT2_PRJ-01_027 - well-formed ObjectId that matches no user */
export const UNKNOWN_USER_ID = "000000000000000000000000";
// TC_TT2_PRJ-01_028 (inactive user) -> USER_UNACTIVE_ID in src/utilities/constant.js
