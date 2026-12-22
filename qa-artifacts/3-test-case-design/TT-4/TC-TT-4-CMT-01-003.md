# TC-TT-4-CMT-01-003: POST /issues/:issueKey/comments (404, 401)

Out of scope / open (no pass/fail expectation): non-member or Viewer caller (Q2, Q3), comment on a `Done` issue (Q7), wrong-type `body` on POST (A3).

---

### TC_TT4_CMT-01_011 - Unknown issue key returns 404
- **Technique:** EP (non-existent resource) / Negative
- **Source Rule / AC:** R5, R6 / AC5
- **Preconditions:** Active user `<AUTHOR_USER_ID>`; key `<UNKNOWN_ISSUE_KEY>` does not exist.
- **Steps to reproduce:**
  1. Send `POST <BASE_URL>/issues/<UNKNOWN_ISSUE_KEY>/comments` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and error body.
- **Test Data:** `{ "body": "Orphan comment" }`
- **Expected Result:** Status `404` with an error body; no comment created.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-01_012 - Missing, unknown or inactive X-User-Id returns 401
- **Technique:** Decision Table (caller identity: missing / unknown / inactive) / Negative
- **Source Rule / AC:** R10 (applies to R6)
- **Preconditions:** Existing issue `<ISSUE_KEY>`; inactive user `<INACTIVE_USER_ID>` exists; `<UNKNOWN_USER_ID>` does not exist.
- **Steps to reproduce:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY>/comments` with valid body and no `X-User-Id` header; check status.
  2. Repeat with `X-User-Id: <UNKNOWN_USER_ID>`; check status.
  3. Repeat with `X-User-Id: <INACTIVE_USER_ID>`; check status.
  4. Send `GET <BASE_URL>/issues/<ISSUE_KEY>/comments` with an active user and check no comment was created.
- **Test Data:** `{ "body": "Unauthenticated attempt" }`

  | Header | Expected |
  | ------ | -------- |
  | missing | 401 |
  | unknown | 401 |
  | inactive | 401 |
- **Expected Result:** All three requests return `401` with an error body; no comment is created.
- **Actual Result:** Not executed

---

## Requirement Traceability Matrix

| TC ID | Rule | AC | Technique |
| ----- | ---- | -- | --------- |
| TC_TT4_CMT-01_011 | R5, R6 | AC5 | EP, Negative |
| TC_TT4_CMT-01_012 | R10 | R10 (no dedicated AC; story-wide `401`) | Decision Table, Negative |
