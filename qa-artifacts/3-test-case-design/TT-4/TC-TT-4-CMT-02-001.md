# TC-TT-4-CMT-02-001: GET /issues/:issueKey/comments

Out of scope / open (no pass/fail expectation): non-member access (Q2, M2), pagination (Q9), tie-breaker order (Q10).

---

### TC_TT4_CMT-02_001 - List returns comments oldest first
- **Technique:** Positive / EP (issue with >=2 comments)
- **Source Rule / AC:** R7 / AC6
- **Preconditions:**
  1. Active user `<AUTHOR_USER_ID>`; existing issue `<ISSUE_KEY>`.
  2. Three comments created via API in order "C1", "C2", "C3", with a short delay between them (distinct `createdAt`).
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/issues/<ISSUE_KEY>/comments` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Check status code.
  3. Check the order of `body` values and `createdAt` values.
- **Test Data:** Comments "C1", "C2", "C3" created in that order.
- **Expected Result:** Status `200`; JSON array of 3 comments ordered oldest first: C1, C2, C3 (`createdAt` ascending).
- **Actual Result:** Not executed

---

### TC_TT4_CMT-02_002 - Issue without comments returns empty array
- **Technique:** EP (empty collection) / BVA (0 items)
- **Source Rule / AC:** R7 / AC7
- **Preconditions:** Active user; existing issue `<ISSUE_KEY_NO_COMMENTS>` with no comments.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/issues/<ISSUE_KEY_NO_COMMENTS>/comments` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Check status code and body.
- **Test Data:** None.
- **Expected Result:** Status `200`; body is `[]`.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-02_003 - Unknown issue key returns 404
- **Technique:** EP (non-existent resource) / Negative
- **Source Rule / AC:** R5, R7 / AC8
- **Preconditions:** Active user; key `<UNKNOWN_ISSUE_KEY>` does not exist.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/issues/<UNKNOWN_ISSUE_KEY>/comments` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Check status code and error body.
- **Test Data:** None.
- **Expected Result:** Status `404` with an error body.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-02_004 - Issue key is trimmed and case-insensitive
- **Technique:** EP (padded / case variants)
- **Source Rule / AC:** R5, R7 / AC6
- **Preconditions:** Existing issue `<ISSUE_KEY>` (upper-case) with at least one comment.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/issues/<ISSUE_KEY>/comments` with `X-User-Id: <AUTHOR_USER_ID>`; note the result.
  2. Send `GET <BASE_URL>/issues/<ISSUE_KEY_LOWERCASE>/comments`; compare.
  3. Send `GET <BASE_URL>/issues/%20<ISSUE_KEY>%20/comments`; compare.
- **Test Data:** Key variants: exact, lower-case, space-padded.
- **Expected Result:** All three return `200` with the identical list.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-02_005 - Missing, unknown or inactive X-User-Id returns 401
- **Technique:** Decision Table (caller identity) / Negative
- **Source Rule / AC:** R10 (applies to R7)
- **Preconditions:** Existing issue `<ISSUE_KEY>`; inactive user `<INACTIVE_USER_ID>`; `<UNKNOWN_USER_ID>` does not exist.
- **Steps to reproduce:**
  1. Send `GET <BASE_URL>/issues/<ISSUE_KEY>/comments` without `X-User-Id`; check status.
  2. Repeat with `X-User-Id: <UNKNOWN_USER_ID>`; check status.
  3. Repeat with `X-User-Id: <INACTIVE_USER_ID>`; check status.
- **Test Data:** Three header variants as above.
- **Expected Result:** All three requests return `401` with an error body and no comment data.
- **Actual Result:** Not executed

---

## Requirement Traceability Matrix

| TC ID | Rule | AC | Technique |
| ----- | ---- | -- | --------- |
| TC_TT4_CMT-02_001 | R7 | AC6 | Positive, EP |
| TC_TT4_CMT-02_002 | R7 | AC7 | EP, BVA (0 items) |
| TC_TT4_CMT-02_003 | R5, R7 | AC8 | EP, Negative |
| TC_TT4_CMT-02_004 | R5, R7 | AC6 | EP |
| TC_TT4_CMT-02_005 | R10 | R10 (no dedicated AC; story-wide `401`) | Decision Table, Negative |
