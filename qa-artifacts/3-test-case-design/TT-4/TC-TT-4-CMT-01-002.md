# TC-TT-4-CMT-01-002: POST /issues/:issueKey/comments (invalid body partitions, trimming)

Common notes: `X-User-Id: <AUTHOR_USER_ID>` (active user); `<ISSUE_KEY>` = existing issue. Whitespace definition (tab/newline/NBSP) is open (A6): only spaces are used here.

---

### TC_TT4_CMT-01_006 - Body field missing is rejected
- **Technique:** EP (missing field) / Negative
- **Source Rule / AC:** R3, R6 / AC2
- **Preconditions:** Active user and existing issue `<ISSUE_KEY>`.
- **Steps to reproduce:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY>/comments` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data (no `body` key).
  3. Check status code and error body.
- **Test Data:** `{}`
- **Expected Result:** Status `400` with an error body; no comment created.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-01_007 - Empty body (0 characters, min-1) is rejected
- **Technique:** BVA (min-1) / EP (empty)
- **Source Rule / AC:** R3, R6 / AC2
- **Preconditions:** Same as TC_TT4_CMT-01_006.
- **Steps to reproduce:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY>/comments` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and error body.
- **Test Data:** `{ "body": "" }`
- **Expected Result:** Status `400` with an error body; no comment created.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-01_008 - Whitespace-only body is rejected
- **Technique:** EP (whitespace-only) / Negative
- **Source Rule / AC:** R3, R6 / AC2
- **Preconditions:** Same as TC_TT4_CMT-01_006.
- **Steps to reproduce:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY>/comments` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and error body.
- **Test Data:** `{ "body": "     " }` (5 spaces)
- **Expected Result:** Status `400` with an error body; no comment created.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-01_009 - Request body missing or malformed is rejected
- **Technique:** EP (missing / malformed payload) / Negative
- **Source Rule / AC:** R6 / AC4
- **Preconditions:** Same as TC_TT4_CMT-01_006.
- **Steps to reproduce:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY>/comments` with `X-User-Id: <AUTHOR_USER_ID>` and no request body.
  2. Check status code and error body.
  3. Send the same request with `Content-Type: application/json` and the malformed payload from Test Data.
  4. Check status code and error body.
- **Test Data:** Malformed JSON: `{ "body": "abc"` (unclosed)
- **Expected Result:** Both requests return `400` with an error body (no `500`); no comment created.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-01_010 - Padded body is accepted and stored trimmed
- **Technique:** EP (padded / trim)
- **Source Rule / AC:** R3, R6 / AC1
- **Preconditions:** Same as TC_TT4_CMT-01_006.
- **Steps to reproduce:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY>/comments` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and returned `body`.
  4. Send `GET <BASE_URL>/issues/<ISSUE_KEY>/comments` and check the stored `body`.
- **Test Data:** `{ "body": "   padded text   " }`
- **Expected Result:** Status `201`; `body` = "padded text" (trimmed) in both the response and the list. (Trim vs 2000-length order is open question Q5 and is not tested here.)
- **Actual Result:** Not executed

---

## Requirement Traceability Matrix

| TC ID | Rule | AC | Technique |
| ----- | ---- | -- | --------- |
| TC_TT4_CMT-01_006 | R3, R6 | AC2 | EP, Negative |
| TC_TT4_CMT-01_007 | R3, R6 | AC2 | BVA (min-1), EP |
| TC_TT4_CMT-01_008 | R3, R6 | AC2 | EP, Negative |
| TC_TT4_CMT-01_009 | R6 | AC4 | EP, Negative |
| TC_TT4_CMT-01_010 | R3, R6 | AC1 | EP (padded/trim) |
