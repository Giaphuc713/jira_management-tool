# Test Cases — TT-1 / USR-01: Caller identification via `X-User-Id` (part 2, `GET /projects`)

Sources: Rules R6, R7, AC3–AC6. Technique: Decision Table (header state × endpoint) — second protected endpoint, confirms the check is global ("every other endpoint").
See the decision table in `TC-TT-1-USR-01-001.md`.

---

## TC_TT1_USR-01_006 — Active user passes caller check on `GET /projects`

- **Technique:** Positive, Decision Table — Rule R6 / AC6
- **Preconditions:** An active seeded user exists.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/projects` with `X-User-Id: <ACTIVE_USER_ID>`.
  2. Inspect the status code.
- **Test Data:** `X-User-Id = <ACTIVE_USER_ID>`.
- **Expected Result:** Status is not `401` (`200`).
- **Actual Result:** Not executed.

## TC_TT1_USR-01_007 — Missing `X-User-Id` rejected on `GET /projects`

- **Technique:** Negative, Decision Table — Rule R7 / AC3
- **Preconditions:** API is running.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/projects` without `X-User-Id`.
  2. Inspect the status code.
- **Test Data:** No headers.
- **Expected Result:** `401`.
- **Actual Result:** Not executed.

## TC_TT1_USR-01_008 — Unknown `X-User-Id` rejected on `GET /projects`

- **Technique:** Negative, Decision Table — Rule R7 / AC4
- **Preconditions:** `<UNKNOWN_USER_ID>` does not exist.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/projects` with `X-User-Id: <UNKNOWN_USER_ID>`.
  2. Inspect the status code.
- **Test Data:** `X-User-Id = <UNKNOWN_USER_ID>`.
- **Expected Result:** `401`.
- **Actual Result:** Not executed.

## TC_TT1_USR-01_009 — Inactive user's `X-User-Id` rejected on `GET /projects`

- **Technique:** Negative, Decision Table — Rule R7 / AC5
- **Preconditions:** A seeded inactive user exists.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/projects` with `X-User-Id: <INACTIVE_USER_ID>`.
  2. Inspect the status code.
- **Test Data:** `X-User-Id = <INACTIVE_USER_ID>`.
- **Expected Result:** `401`.
- **Actual Result:** Not executed.

---

## Requirement Traceability Matrix (RTM)

| Test Case ID      | Rule | AC  | Technique                    |
| ----------------- | ---- | --- | ---------------------------- |
| TC_TT1_USR-01_006 | R6   | AC6 | Positive, Decision Table     |
| TC_TT1_USR-01_007 | R7   | AC3 | Negative, Decision Table     |
| TC_TT1_USR-01_008 | R7   | AC4 | Negative, Decision Table     |
| TC_TT1_USR-01_009 | R7   | AC5 | Negative, Decision Table     |
