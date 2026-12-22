# Test Cases — TT-1 / USR-01: Caller identification via `X-User-Id` (part 1, `GET /users`)

Sources: Rules R6, R7, AC3–AC6, AC10.
Techniques: Decision Table (header state × endpoint), EP on `X-User-Id`.
Protected endpoint used: `GET /users` (second endpoint `GET /projects` in file 002).

Decision table (this file):

| Header state            | `GET /users` | `GET /projects` | Test case      |
| ----------------------- | ------------ | --------------- | -------------- |
| Valid active user       | not 401      | not 401         | 001 / 006      |
| Absent                  | 401          | 401             | 002 / 007      |
| Unknown (well-formed)   | 401          | 401             | 003 / 008      |
| Inactive user           | 401          | 401             | 004 / 009      |

---

## TC_TT1_USR-01_001 — Active user passes caller check

- **Technique:** Positive, EP (valid active) — Rule R6 / AC6
- **Preconditions:** An active seeded user exists.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/users` with header `X-User-Id: <ACTIVE_USER_ID>`.
  2. Inspect the status code.
- **Test Data:** `X-User-Id = <ACTIVE_USER_ID>`.
- **Expected Result:** Request proceeds: status is not `401` (`200`).
- **Actual Result:** Not executed.

## TC_TT1_USR-01_002 — Missing `X-User-Id` is rejected

- **Technique:** Negative, EP (absent) — Rule R7 / AC3
- **Preconditions:** API is running.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/users` without an `X-User-Id` header.
  2. Inspect the status code.
- **Test Data:** No headers.
- **Expected Result:** `401`.
- **Actual Result:** Not executed.

## TC_TT1_USR-01_003 — Unknown `X-User-Id` is rejected

- **Technique:** Negative, EP (unknown id) — Rule R7 / AC4
- **Preconditions:** `<UNKNOWN_USER_ID>` is a well-formed id that does not exist in the database.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/users` with `X-User-Id: <UNKNOWN_USER_ID>`.
  2. Inspect the status code.
- **Test Data:** `X-User-Id = <UNKNOWN_USER_ID>`.
- **Expected Result:** `401`.
- **Actual Result:** Not executed.

## TC_TT1_USR-01_004 — Inactive user's `X-User-Id` is rejected

- **Technique:** Negative, EP (inactive) — Rule R7 / AC5
- **Preconditions:** A seeded user with `isActive=false` exists.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/users` with `X-User-Id: <INACTIVE_USER_ID>`.
  2. Inspect the status code.
- **Test Data:** `X-User-Id = <INACTIVE_USER_ID>`.
- **Expected Result:** `401`.
- **Actual Result:** Not executed.

## TC_TT1_USR-01_005 — 401 body follows the `Error` schema

- **Technique:** Contract, Negative — Rule R7 / AC10
- **Preconditions:** API is running.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/users` without `X-User-Id`; record the response body.
  2. Send `GET <BASE_URL>/users` with `X-User-Id: <UNKNOWN_USER_ID>`; record the body.
  3. Send `GET <BASE_URL>/users` with `X-User-Id: <INACTIVE_USER_ID>`; record the body.
  4. Validate each body against `{ error: { code, message, details? } }`.
- **Test Data:** Absent / `<UNKNOWN_USER_ID>` / `<INACTIVE_USER_ID>`.
- **Expected Result:** All three responses are `401` with `error.code` and `error.message` present (strings); `details` optional. Code/message text is not asserted (open question Q6).
- **Actual Result:** Not executed.

---

## Requirement Traceability Matrix (RTM)

| Test Case ID      | Rule | AC   | Technique                    |
| ----------------- | ---- | ---- | ---------------------------- |
| TC_TT1_USR-01_001 | R6   | AC6  | Positive, EP, Decision Table |
| TC_TT1_USR-01_002 | R7   | AC3  | Negative, EP, Decision Table |
| TC_TT1_USR-01_003 | R7   | AC4  | Negative, EP, Decision Table |
| TC_TT1_USR-01_004 | R7   | AC5  | Negative, EP, Decision Table |
| TC_TT1_USR-01_005 | R7   | AC10 | Contract, Negative           |
