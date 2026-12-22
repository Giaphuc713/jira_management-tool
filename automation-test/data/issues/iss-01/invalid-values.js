export const INVALID_TYPE = {
  EPIC: "Epic", //   TC_TT3_ISS-01_003 (not in Story/Task/Bug)
  NULL: null, //     TC_TT3_ISS-01_003
  NUMBER: 123, //    TC_TT3_ISS-01_003 (wrong type)
};

export const INVALID_TITLE = {
  NULL: null, //             TC_TT3_ISS-01_004
  NUMBER: 12345, //          TC_TT3_ISS-01_004
  EMPTY: "", //              TC_TT3_ISS-01_004
  TOO_SHORT: "ab", //        TC_TT3_ISS-01_007 (2 chars)
  TOO_LONG: "a".repeat(201), // TC_TT3_ISS-01_007
};

/** TC_TT3_ISS-01_006 - padded title, API trims it to "abc" */
export const PADDED_TITLE = "  abc  ";

export const INVALID_PRIORITY = {
  URGENT: "Urgent", // TC_TT3_ISS-01_008
  EMPTY: "", //        TC_TT3_ISS-01_008
  NUMBER: 5, //        TC_TT3_ISS-01_008
};

export const INVALID_DESCRIPTION = {
  TOO_LONG: "d".repeat(5001), // TC_TT3_ISS-01_009
};

export const INVALID_STORY_POINTS = {
  BELOW_MIN: -1, //  TC_TT3_ISS-01_014
  ABOVE_MAX: 101, // TC_TT3_ISS-01_014
};

/** TC_TT3_ISS-01_020 - valid-format key that matches no project */
export const UNKNOWN_PROJECT_KEY = "NOPROJECTX";

/** TC_TT3_ISS-01_022 - well-formed ObjectId that matches no user */
export const UNKNOWN_USER_ID = "000000000000000000000000";
// TC_TT3_ISS-01_021 (non-member)   -> MEMBER_ID in utils/constant.js
// TC_TT3_ISS-01_022 (inactive user) -> USER_UNACTIVE_ID in utils/constant.js
