# Test Cases — TT-1 / USR-02: `GET /users` (part 1)

Sources: Rules R1–R4, R8, R9, AC7–AC9. Techniques: Positive/Negative, EP, BVA (displayName 1–50 on returned data), property checks.
Note: no API creates users, so data rules are verified on seeded data as returned by `GET /users` (Q8).

---

## TC_TT1_USR-02_001 — Active caller receives the array of users

- **Technique:** Positive — Rule R8 / AC7
- **Preconditions:** Seed data loaded; active user exists.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/users` with `X-User-Id: <ACTIVE_USER_ID>`.
  2. Check status and that the body is a JSON array.
  3. Compare the array length with the number of seeded users.
- **Test Data:** `X-User-Id = <ACTIVE_USER_ID>`.
- **Expected Result:** `200`; body is an array containing all users. Whether inactive users are included is not asserted (Q7).
- **Actual Result:** Not executed.

## TC_TT1_USR-02_002 — `email` is lowercase, trimmed and unique

- **Technique:** Data/Property check — Rules R1 / AC8
- **Preconditions:** Same as _001.
- **Steps to reproduce:**
  1. Call `GET /users` as `<ACTIVE_USER_ID>`.
  2. For every item verify `email` is a non-empty string equal to its own `trim().toLowerCase()`.
  3. Verify no two items share the same `email`.
- **Test Data:** Response of `GET /users`.
- **Expected Result:** All emails are lowercase, have no leading/trailing spaces, and are unique across the list.
- **Actual Result:** Not executed.

## TC_TT1_USR-02_003 — `displayName` length within 1–50 (BVA on returned data)

- **Technique:** BVA/EP — Rule R2 / AC8
- **Preconditions:** Same as _001. If seed data has users with a 1-char and a 50-char name, those are the boundary samples.
- **Steps to reproduce:**
  1. Call `GET /users` as `<ACTIVE_USER_ID>`.
  2. For every item verify `displayName` is a string with length between 1 and 50 and is trimmed.
  3. Record the shortest and longest lengths observed.
- **Test Data:** Response of `GET /users`.
- **Expected Result:** Every `displayName` has 1 ≤ length ≤ 50 and no leading/trailing spaces (none empty, none > 50).
- **Actual Result:** Not executed.

## TC_TT1_USR-02_004 — `isActive` is boolean and timestamps are present

- **Technique:** Data/Contract — Rules R3, R4 / AC8
- **Preconditions:** Same as _001; seed includes at least one active and one inactive user.
- **Steps to reproduce:**
  1. Call `GET /users` as `<ACTIVE_USER_ID>`.
  2. For every item verify `typeof isActive === "boolean"`.
  3. Verify `createdAt` and `updatedAt` are present and valid date-time strings.
- **Test Data:** Response of `GET /users`.
- **Expected Result:** `isActive` is `true`/`false` on every item; `createdAt` and `updatedAt` exist and parse as dates.
- **Actual Result:** Not executed.

## TC_TT1_USR-02_005 — Missing `X-User-Id` on `GET /users` returns 401

- **Technique:** Negative, EP (absent) — Rule R9 / AC9
- **Preconditions:** API running.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/users` without `X-User-Id`.
  2. Inspect status and body.
- **Test Data:** No headers.
- **Expected Result:** `401`; body has `error` object per `Error` schema; no user data returned.
- **Actual Result:** Not executed.

---

## Requirement Traceability Matrix (RTM)

| Test Case ID      | Rule   | AC  | Technique              |
| ----------------- | ------ | --- | ---------------------- |
| TC_TT1_USR-02_001 | R8     | AC7 | Positive               |
| TC_TT1_USR-02_002 | R1     | AC8 | Data/Property          |
| TC_TT1_USR-02_003 | R2     | AC8 | BVA, EP                |
| TC_TT1_USR-02_004 | R3, R4 | AC8 | Data/Contract          |
| TC_TT1_USR-02_005 | R9     | AC9 | Negative, EP           |
