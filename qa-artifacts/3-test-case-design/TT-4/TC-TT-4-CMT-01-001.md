# TC-TT-4-CMT-01-001: POST /issues/:issueKey/comments (valid creation, body length boundaries)

Common notes: `<BASE_URL>` = API root; header `X-User-Id: <AUTHOR_USER_ID>` identifies the caller (active user). `<ISSUE_KEY>` = key of an existing issue. No real credentials are used.

---

### TC_TT4_CMT-01_001 - Create comment with valid body returns 201 and server-set fields
- **Technique:** Positive / EP (valid partition)
- **Source Rule / AC:** R1, R2, R3, R4, R6 / AC1
- **Preconditions:**
  1. Active user `<AUTHOR_USER_ID>` exists.
  2. Issue `<ISSUE_KEY>` exists.
- **Steps to reproduce:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY>/comments` with header `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and response body.
  4. Check `authorId`, `issueId`, `createdAt`, `updatedAt`.
- **Test Data:** `{ "body": "First comment" }`
- **Expected Result:** Status `201`. Response contains `body` = "First comment", `authorId` = `<AUTHOR_USER_ID>`, `issueId` = id of `<ISSUE_KEY>`, `createdAt` and `updatedAt` set (non-empty timestamps).
- **Actual Result:** Not executed

---

### TC_TT4_CMT-01_002 - Body of 1 character (min boundary) is accepted
- **Technique:** BVA (min)
- **Source Rule / AC:** R3, R6 / AC1
- **Preconditions:** Same as TC_TT4_CMT-01_001.
- **Steps to reproduce:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY>/comments` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and returned `body`.
- **Test Data:** `{ "body": "a" }` (1 character)
- **Expected Result:** Status `201`; returned `body` = "a".
- **Actual Result:** Not executed

---

### TC_TT4_CMT-01_003 - Body of 2000 characters (max boundary) is accepted
- **Technique:** BVA (max)
- **Source Rule / AC:** R3, R6 / AC3
- **Preconditions:** Same as TC_TT4_CMT-01_001.
- **Steps to reproduce:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY>/comments` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body with `body` = 2000 x "a".
  3. Check status code and length of returned `body`.
- **Test Data:** `{ "body": "<2000 x 'a'>" }`
- **Expected Result:** Status `201`; returned `body` length = 2000.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-01_004 - Body of 2001 characters (max+1) is rejected
- **Technique:** BVA (max+1) / Negative
- **Source Rule / AC:** R3, R6 / AC3
- **Preconditions:** Same as TC_TT4_CMT-01_001; note the current number of comments of the issue (via `GET` list).
- **Steps to reproduce:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY>/comments` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body with `body` = 2001 x "a".
  3. Check status code and error body.
  4. Send `GET <BASE_URL>/issues/<ISSUE_KEY>/comments` and compare count.
- **Test Data:** `{ "body": "<2001 x 'a'>" }`
- **Expected Result:** Status `400` with an error body; no comment is created (count unchanged).
- **Actual Result:** Not executed

---

### TC_TT4_CMT-01_005 - Issue key is trimmed and case-insensitive
- **Technique:** EP (padded / case variants of the path parameter)
- **Source Rule / AC:** R5, R6 / AC1
- **Preconditions:** Same as TC_TT4_CMT-01_001; issue key is upper-case, e.g. `<ISSUE_KEY>`.
- **Steps to reproduce:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY_LOWERCASE>/comments` with `X-User-Id: <AUTHOR_USER_ID>` and body from Test Data.
  2. Check status and `issueId`.
  3. Send `POST <BASE_URL>/issues/%20<ISSUE_KEY>%20/comments` (key padded with spaces) with the same header and body.
  4. Check status and `issueId`.
- **Test Data:** `{ "body": "Key variant" }`
- **Expected Result:** Both requests return `201` and `issueId` = id of the same issue.
- **Actual Result:** Not executed

---

## Requirement Traceability Matrix

| TC ID | Rule | AC | Technique |
| ----- | ---- | -- | --------- |
| TC_TT4_CMT-01_001 | R1, R2, R3, R4, R6 | AC1 | Positive, EP |
| TC_TT4_CMT-01_002 | R3, R6 | AC1 | BVA (min) |
| TC_TT4_CMT-01_003 | R3, R6 | AC3 | BVA (max) |
| TC_TT4_CMT-01_004 | R3, R6 | AC3 | BVA (max+1), Negative |
| TC_TT4_CMT-01_005 | R5, R6 | AC1 | EP |
