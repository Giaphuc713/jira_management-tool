/**
 * HARD-CODED invalid values for POST /projects/:key/members.
 * Source: qa-artifacts/3-test-case-design/TT-2/TC-TT-2-PRJ-04-00*.md
 * (kept fixed on purpose - negative cases must be deterministic).
 */
export const INVALID_ROLE = {
  OUTSIDE_ENUM: "Owner", // TC_TT2_PRJ-04_004
  EMPTY: "", //             TC_TT2_PRJ-04_005
};

export const INVALID_USER_ID = {
  MALFORMED: "not-an-id", // TC_TT2_PRJ-04_007
};

// TC_TT2_PRJ-04_006 (missing userId) -> body without the userId field
// TC_TT2_PRJ-04_010 (Member caller)  -> MEMBER_ID, added as Member first
// TC_TT2_PRJ-04_012 (outsider)       -> MEMBER_ID, never added to the project
// TC_TT2_PRJ-04_001/003/009/014 new user -> MEMBER_ID_2 in src/utilities/constant.js
