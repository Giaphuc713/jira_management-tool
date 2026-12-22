/**
 * HARD-CODED invalid values for USR-01 (X-User-Id header).
 * Source: qa-artifacts/3-test-case-design/TT-1/TC-TT-1-USR-01-00*.md
 * (kept fixed on purpose - negative cases must be deterministic).
 */

/** TC_TT1_USR-01_002, _005, _007 - `X-User-Id` header absent */
export const NO_HEADERS = {};

// Inactive user -> USER_UNACTIVE_ID in utils/constant.js
// (TC_TT1_USR-01_004, _005, _009)
