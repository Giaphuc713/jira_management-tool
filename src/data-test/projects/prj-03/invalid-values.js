/**
 * HARD-CODED invalid values for GET /projects/:key.
 * Source: qa-artifacts/3-test-case-design/TT-2/TC-TT-2-PRJ-03-00*.md
 * (kept fixed on purpose - negative cases must be deterministic).
 */

/** TC_TT2_PRJ-03_008 - well-formed ObjectId that matches no user */
export const UNKNOWN_USER_ID = "000000000000000000000000";
// TC_TT2_PRJ-03_009 (inactive user) -> USER_UNACTIVE_ID in src/utilities/constant.js
// TC_TT2_PRJ-03_006 (outsider)      -> MEMBER_ID, never added to the new project
