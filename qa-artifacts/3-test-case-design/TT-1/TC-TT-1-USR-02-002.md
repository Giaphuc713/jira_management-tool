# Test Cases — TT-1 / USR-02: `GET /users` (part 2, 401 variants)

Sources: Rule R9, AC9. Technique: Negative, EP (unknown / inactive).

---

## TC_TT1_USR-02_006 — Unknown `X-User-Id` on `GET /users` returns 401

- **Technique:** Negative, EP (unknown id) — Rule R9 / AC9
- **Preconditions:** `<UNKNOWN_USER_ID>` is well-formed and not in the database.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/users` with `X-User-Id: <UNKNOWN_USER_ID>`.
  2. Inspect status and body.
- **Test Data:** `X-User-Id = <UNKNOWN_USER_ID>`.
- **Expected Result:** `401`; `Error`-schema body; no user list returned.
- **Actual Result:** Not executed.

## TC_TT1_USR-02_007 — Inactive user on `GET /users` returns 401

- **Technique:** Negative, EP (inactive) — Rule R9 / AC9
- **Preconditions:** A seeded user with `isActive=false` exists.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/users` with `X-User-Id: <INACTIVE_USER_ID>`.
  2. Inspect status and body.
- **Test Data:** `X-User-Id = <INACTIVE_USER_ID>`.
- **Expected Result:** `401`; `Error`-schema body; no user list returned.
- **Actual Result:** Not executed.

---

## Requirement Traceability Matrix (RTM)

| Test Case ID      | Rule | AC  | Technique    |
| ----------------- | ---- | --- | ------------ |
| TC_TT1_USR-02_006 | R9   | AC9 | Negative, EP |
| TC_TT1_USR-02_007 | R9   | AC9 | Negative, EP |
