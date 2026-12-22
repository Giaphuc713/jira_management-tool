/**
 * HARD-CODED invalid values for USR-02 (X-User-Id header on GET /users).
 * Source: qa-artifacts/3-test-case-design/TT-1/TC-TT-1-USR-02-00*.md
 * (kept fixed on purpose - negative cases must be deterministic).
 */

/** TC_TT1_USR-02_005 - `X-User-Id` header absent */
export const NO_HEADERS = {};

// Inactive user -> USER_UNACTIVE_ID in utils/constant.js (TC_TT1_USR-02_007)
