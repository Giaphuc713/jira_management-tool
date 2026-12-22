# Test Cases — TT-1 / SYS-01: `GET /health`

Sources: Rule R5, AC1, AC2. Techniques: EP on `X-User-Id` (absent / valid active / unknown / inactive), Positive/Negative.
Placeholders: `<ACTIVE_USER_ID>`, `<INACTIVE_USER_ID>`, `<UNKNOWN_USER_ID>` (well-formed, not in DB), `<BASE_URL>`.

---

## TC_TT1_SYS-01_001 — Health check without `X-User-Id` returns 200 ok

- **Technique:** Positive, EP (header absent) — Rule R5 / AC1
- **Preconditions:** API is running and reachable at `<BASE_URL>`.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/health` with no `X-User-Id` header.
  2. Inspect the status code and body.
- **Test Data:** No headers.
- **Expected Result:** `200`; body is `{ "status": "ok" }`.
- **Actual Result:** Not executed.

## TC_TT1_SYS-01_002 — Health check with a valid active `X-User-Id` returns 200 ok

- **Technique:** Positive, EP (valid active) — Rule R5 / AC2
- **Preconditions:** An active seeded user exists.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/health` with header `X-User-Id: <ACTIVE_USER_ID>`.
  2. Inspect the status code and body.
- **Test Data:** `X-User-Id = <ACTIVE_USER_ID>`.
- **Expected Result:** `200`; body is `{ "status": "ok" }`.
- **Actual Result:** Not executed.

## TC_TT1_SYS-01_003 — Health check ignores an unknown `X-User-Id`

- **Technique:** Negative, EP (unknown id) — Rule R5 / AC2
- **Preconditions:** `<UNKNOWN_USER_ID>` does not exist in the database.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/health` with header `X-User-Id: <UNKNOWN_USER_ID>`.
  2. Inspect the status code and body.
- **Test Data:** `X-User-Id = <UNKNOWN_USER_ID>`.
- **Expected Result:** `200`; body is `{ "status": "ok" }` (header is not evaluated; no `401`).
- **Actual Result:** Not executed.

## TC_TT1_SYS-01_004 — Health check ignores an inactive user's `X-User-Id`

- **Technique:** Negative, EP (inactive user) — Rule R5 / AC2
- **Preconditions:** A seeded user with `isActive=false` exists.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/health` with header `X-User-Id: <INACTIVE_USER_ID>`.
  2. Inspect the status code and body.
- **Test Data:** `X-User-Id = <INACTIVE_USER_ID>`.
- **Expected Result:** `200`; body is `{ "status": "ok" }` (no `401`).
- **Actual Result:** Not executed.

---

## Requirement Traceability Matrix (RTM)

| Test Case ID      | Rule | AC  | Technique         |
| ----------------- | ---- | --- | ----------------- |
| TC_TT1_SYS-01_001 | R5   | AC1 | Positive, EP      |
| TC_TT1_SYS-01_002 | R5   | AC2 | Positive, EP      |
| TC_TT1_SYS-01_003 | R5   | AC2 | Negative, EP      |
| TC_TT1_SYS-01_004 | R5   | AC2 | Negative, EP      |
